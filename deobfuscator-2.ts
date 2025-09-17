import fs from "node:fs/promises";
import * as walk from "acorn-walk";
import { parse } from "@typescript-eslint/parser";
import { generate } from "astring";
import { analyze } from "eslint-scope";
import { findVariable } from "eslint-utils";
import vm, { type Context } from "node:vm";
import { format } from "prettier";
import type {
  CallExpression,
  Expression,
  FunctionDeclaration,
  Identifier,
  Node,
  Super,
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

function bringFunctionInScope(node: FunctionDeclaration) {
  const params = node.params as Identifier[];

  let scopingCode = `var ${node.id.name} = (() => {\n`;

  walk.simple(node.body, {
    Identifier(idNode) {
      if (idNode.name === node.id?.name) return;
      if (params.some((a) => a.type === "Identifier" && a.name === idNode.name)) return;
      const scope = [idNode, ...nodeAncestryMap.get((node as any)._id)!]
        .map((n) => scopeManager.acquire(n as any, true))
        .find((s) => s);
      const def = findVariable(scope!, idNode);

      if ((def?.defs?.[0]?.node as Node)?.type === "FunctionDeclaration") {
        if (scope?.upper === scopeManager.globalScope) return;
        const n = def?.defs?.[0]?.node as FunctionDeclaration;
        scopingCode += n.id.name + " = ";
        scopingCode += bringFunctionInScope(n) + "\n";
      } else {
        console.log(idNode.type, generate(idNode));
        scopingCode += def?.defs?.[0]?.node ? generate(def.defs[0].node) + ";\n" : "";
      }
    },
  });

  scopingCode += "return " + generate(node);
  scopingCode += `\n})();\n`;

  return scopingCode;
}

function evalCall(node: CallExpression) {
  if (node.type === "CallExpression") {
    const callee = node.callee as Identifier;
    const customContext = vm.createContext(Object.assign({}, context));
    if (!callee.name) return undefined;

    let definitions: string[] = [];

    const define = (node: Identifier) => {
      const scope = [node, ...nodeAncestryMap.get((node as any)._id)!]
        .map((n) => scopeManager.acquire(n as any, true))
        .find((s) => s);
      const def = findVariable(scope!, node);

      const defNode = def?.defs?.[0]?.node;
      if (defNode) {
        definitions.push(generate(defNode));
      }
    };

    node.arguments.forEach((node) => {
      walk.simple(node, {
        Identifier(node) {
          define(node);
        },
      });
    });

    const scope = [node, ...nodeAncestryMap.get((node as any)._id)!]
      .map((n) => scopeManager.acquire(n as any, true))
      .find((s) => s);
    const def = findVariable(scope!, node.callee as Identifier);

    const defNode = def?.defs[0]?.node as FunctionDeclaration;

    if (defNode) {
      if (defNode.params.length !== 5) return false;
      const scopingCode = bringFunctionInScope(defNode);
      console.log(scopingCode);
      vm.runInContext(scopingCode, customContext);
    }

    vm.runInContext(definitions.join(";\n"), customContext);

    return vm.runInContext(generate(node), customContext);
  }
  throw new Error("unknown node type " + node.type);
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
            a.type === "UnaryExpression"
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
