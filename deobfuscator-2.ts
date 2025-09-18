import fs from "node:fs/promises";
import * as walk from "acorn-walk";
import { parse } from "@typescript-eslint/parser";
import { generate } from "astring";
import { analyze } from "eslint-scope";
import { findVariable } from "eslint-utils";
import vm, { type Context } from "node:vm";
import { format } from "prettier";
import prettierSync from "@prettier/sync";
import type {
	AssignmentExpression,
  CallExpression,
  Expression,
  FunctionDeclaration,
  Identifier,
  Node,
  Super,
  VariableDeclarator,
} from "acorn";
import { error } from "node:console";

const input = process.argv[2];
const output = process.argv[3];

if (!input || !output) {
  console.error("missing input or output");
  process.exit(1);
}

const utils = await fs.readFile("tetrio-utils.js", "utf-8");
const raw = (await fs.readFile(input, "utf-8"))
  .replaceAll("!0", "true")
  .replaceAll("!1", "false");

const ast = parse(raw, {
  sourceType: "module",
  ecmaVersion: 2022,
});

const scopeManager = analyze(ast as any, {
  sourceType: "module",
  ecmaVersion: 2022,
});

const context: any = {
  Buffer,
  console,
  performance,
  Response,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  setInterval: setInterval,
  clearInterval: clearInterval,
  localStorage: {
    items: new Map<string, string>(),
    getItem(key: string) {
      return this.items.get(key);
    },
    setItem(key: string, value: string) {
      return this.items.set(key, value);
    },
  },
  addEventListener: () => {},
  document: { createElement: () => ({}) },
};

context.window = context;
context.self = context;
context.global = context;
context.globalThis = context;
context.tetrio = context;

vm.createContext(context);

// step 1: run the file to get all top-level declarations
vm.runInContext(utils + raw, context);

// step 2: build an ancestry map so we have the ancestors for every node
const nodeAncestryMap = new Map<number, Node[]>();

let nextID = 0;

walk.fullAncestor(ast as any, (node, state, ancestors) => {
  const id = nextID++;
  (node as any)._id = id;
  nodeAncestryMap.set(id, [...ancestors]);
});

const grabScope = (node: Node) =>
  [node, ...nodeAncestryMap.get((node as any)._id)!]
    .map((n) => scopeManager.acquire(n as any, true))
    .find((s) => s);

function bringFunctionInScope(node: FunctionDeclaration) {
  const params = node.params as Identifier[];

  // core idea: create an IIFE that defines all the variables we need in scope and returns the function definition. Do this recursively
  let scopingCode = `${node.id.name} = (() => {\n`;

  walk.simple(node.body, {
    Identifier(idNode) {
      // skip if its a recursive call or a parameter
      if (idNode.name === node.id?.name) return;
      if (params.some((a) => a.type === "Identifier" && a.name === idNode.name)) return;
      const scope = grabScope(idNode);
      const def = findVariable(scope!, idNode);

      // global scope things are already defined
      const defNode = def?.defs?.[0]?.node as Node;
      if (!defNode) return;
      if (nodeAncestryMap.get((defNode as any)._id)?.length === 2) return;

      if (defNode.type === "FunctionDeclaration") {
        // recursion!
        scopingCode += bringFunctionInScope(defNode as FunctionDeclaration) + "\n";
      } else {
        scopingCode += "let " + generate(defNode) + ";\n";
      }
    },
  });

  scopingCode += "return " + generate(node);
  scopingCode += `\n})();\n`;

  return scopingCode;
}

function evalCall(node: CallExpression) {
  let abort = false;
  const callee = node.callee as Identifier;

  // custom context for this call, will hold variables and outermost function definition
  const customContext = vm.createContext(Object.assign({}, context));
  if (!callee.name) return undefined;

  let definitions: string[] = [];

  /** adds a variable to the list of definitions. e.x. If we have s(y, 0, 0, 915) we need `y` */
  const define = (node: Identifier) => {
    const scope = grabScope(node);
    const def = findVariable(scope!, node);

    const defNode = def?.defs?.[0]?.node as Node;
    if (defNode?.type === "FunctionDeclaration" || defNode?.type === "FunctionExpression") {
      abort = true;
      return;
    }
    if (defNode) {
      if (
        defNode.type === "VariableDeclarator" &&
        (defNode as VariableDeclarator).init === null
      ) {
        const firstWrite = def?.references?.find((r) => r.isWrite())?.writeExpr;
				const target = nodeAncestryMap.get((firstWrite as Node)?._id!)?.at(-2)!;
				const expr = target as AssignmentExpression;
				walk.simple(expr.right, {
					Identifier(node) {
						define(node);
					}
				});
        if (target) {
          definitions.push(
            generate(target)
          );
        }
        return;
      } else {
        definitions.push(generate(defNode));
      }
    }
  };

  // make sure we have the vars we need
  node.arguments.forEach((node) => {
    // use a walk in case we encounter a unary expression, etc
    walk.simple(node, {
      Identifier(node) {
        define(node);
      },
    });
  });

  if (abort) return false;

  const scope = grabScope(node);
  const def = findVariable(scope!, node.callee as Identifier);

  const defNode = def?.defs[0]?.node as FunctionDeclaration;

  let raw = "";

  // start recursively pulling in function definitions
  if (defNode) {
    if (defNode.params.length !== 5) return false;
    const scopingCode = bringFunctionInScope(defNode);

    raw = scopingCode;
  }

  raw += "\n" + definitions.join(";\n");
  raw += `\n${generate(node)};`;
  console.log(prettierSync.format(raw, { parser: "typescript" }));

  return vm.runInContext(raw, customContext);
}

// step 2: get rid of all the top level obfuscation
try {
  let hits = 0;

  walk.simple(ast as any, {
    CallExpression(node) {
      if (!node.callee || !node.arguments) return;
      if (node.arguments.length < 1) return;
      if (
        !node.arguments.every(
          (a) =>
            a.type === "Literal" ||
            a.type === "Identifier" ||
            a.type === "UnaryExpression" ||
            a.type === "BinaryExpression"
        )
      )
        return;

      console.log("found candidate", generate(node));

      const val = evalCall(node);
      if (val === false) return;
      if (
        typeof val !== "string" &&
        typeof val !== "number" &&
        typeof val !== "boolean"
      ) {
        console.log("  not a string/number/boolean result", val);
        return;
      }

      console.log(val);
      console.log(++hits);

      Object.assign(node, {
        type: "Literal",
        value: val,
        raw: JSON.stringify(val),
      });
    },
  });

  // step 3: merge strings

  walk.simple(ast as any, {
    BinaryExpression(node) {
      if (node.operator === "+") {
        const left =
          node.left.type === "Literal" && typeof node.left.value === "string"
            ? node.left
            : null;
        const right =
          node.right.type === "Literal" && typeof node.right.value === "string"
            ? node.right
            : null;
        if (left && right) {
          Object.assign(node, {
            type: "Literal",
            value: ((left.value as string) + right.value) as string,
            raw: JSON.stringify(((left.value as string) + right.value) as string),
          });
        }
      }
    },
  });
} catch (e) {
  // throw e;
  console.error(e);
}

const result = generate(ast as any);
const formatted = await format(result, {
  parser: "typescript",
  arrowParens: "always",
  bracketSpacing: true,
  endOfLine: "lf",
  htmlWhitespaceSensitivity: "css",
  insertPragma: false,
  singleAttributePerLine: false,
  bracketSameLine: false,
  jsxBracketSameLine: false,
  jsxSingleQuote: false,
  printWidth: 90,
  proseWrap: "preserve",
  quoteProps: "as-needed",
  requirePragma: false,
  semi: true,
  singleQuote: false,
  tabWidth: 2,
  trailingComma: "es5",
  useTabs: false,
  embeddedLanguageFormatting: "auto",
  vueIndentScriptAndStyle: false,
  experimentalTernaries: false,
});
await fs.writeFile(output, formatted, "utf-8");

process.exit(0);
