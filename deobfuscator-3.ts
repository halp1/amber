// this is so cursed and kind of doesn't work, scrapping for now

// process.exit(0);

import fs from "node:fs/promises";
import * as walk from "acorn-walk";
import { parse } from "@typescript-eslint/parser";
import { generate } from "astring";
import { analyze } from "eslint-scope";
import { findVariable } from "eslint-utils";
import vm, { type Context } from "node:vm";
import { format } from "prettier";
import type { FunctionDeclaration, Node, SequenceExpression } from "acorn";

declare module "acorn" {
  interface Node {
    _id?: number;
  }
}

const input = process.argv[2];
const output = process.argv[3];

if (!input || !output) {
  console.error("missing input or output");
  process.exit(1);
}

const utils = await fs.readFile("tetrio-utils.js", "utf-8");
const raw = await fs.readFile(input, "utf-8");

const ast = parse(raw, {
  sourceType: "module",
  ecmaVersion: 2022,
});

const scopeManager = analyze(ast as any, {
  sourceType: "module",
  ecmaVersion: 2022,
});

const buildContext = () => {
  const initContext: any = {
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

  initContext.window = initContext;
  initContext.self = initContext;
  initContext.global = initContext;
  initContext.globalThis = initContext;
  initContext.tetrio = initContext;
  return vm.createContext(initContext);
};

const context = buildContext();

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

function evalNode(node: any, _context?: Context): any {
  if (node.type === "CallExpression") {
    const calleeName = node.callee.name;
    let customContext = _context ?? vm.createContext(Object.assign({}, context));
    if (!calleeName) return undefined;
    const scope = [node, ...nodeAncestryMap.get((node as any)._id)!]
      .map((n) => scopeManager.acquire(n, true))
      .find((s) => s);
    const def = findVariable(scope!, node.callee);

    const defNode = def?.defs[0]?.node;
    if (defNode) {
      if ((defNode as FunctionDeclaration).params?.length !== 5) return false;

      const functionBody = (defNode as FunctionDeclaration).body;
      walk.simple(functionBody, {
        Identifier(idNode) {
          if (idNode.name === calleeName) return;
          if (
            (defNode as FunctionDeclaration).params.some(
              (a) => a.type === "Identifier" && a.name === idNode.name
            )
          )
            return;
          evalNode(idNode, customContext);
        },
      });
    }

    vm.runInContext(
      def?.defs?.[0]?.node ? generate(def!.defs[0].node) : "",
      customContext
    );

    const args = node.arguments.map((a: any) => {
      const val = evalNode(a);
      return val !== undefined ? JSON.stringify(val) : generate(a);
    });
    console.log("eval", `${calleeName}(${args.join(",")})`);
    return vm.runInContext(`${calleeName}(${args.join(",")})`, customContext);
  } else if (node.type === "Identifier") {
    console.log("identifier", node.name);
    let customContext = _context ?? vm.createContext(Object.assign({}, context));
    const scope = [node, ...nodeAncestryMap.get((node as any)._id)!]
      .map((n) => scopeManager.acquire(n, true))
      .find((s) => s);
    const def = findVariable(scope!, node);

    if ((def?.defs?.[0]?.node as Node)?.type === "FunctionDeclaration") {
      const defNode = def?.defs[0]?.node;
      if (defNode) {
        if ((defNode as FunctionDeclaration).params?.length !== 5) return false;

        const functionBody = (defNode as FunctionDeclaration).body;
        walk.simple(functionBody, {
          Identifier(idNode) {
            if (idNode.name === node.name) return;
            if (
              (defNode as FunctionDeclaration).params.some(
                (a) => a.type === "Identifier" && a.name === idNode.name
              )
            )
              return;
            evalNode(idNode, customContext);
          },
        });
      }
    }

    console.log(
      "eval identifier",
      node.name,
      "from",
      def?.defs[0]?.node ? generate(def!.defs[0].node) : "unknown"
    );

    vm.runInContext(def!.defs[0].node ? generate(def!.defs[0].node) : "", customContext);
    return vm.runInContext(node.name, customContext);
  } else if (node.type === "Literal") {
    console.log("literal", node.value);
    return node.value;
  }
  throw new Error("unknown node type " + node.type);
}

// step 2: get rid of all the top level obfuscation

try {
  let hits = 0;

  const context = buildContext();
  context.__results__ = {};

  walk.simple(ast as any, {
    CallExpression(node) {
      if (!node.callee || !node.arguments) return;
      if (node.arguments.length < 1) return;
      if (!node.arguments.every((a) => a.type === "Literal" || a.type === "Identifier" || a.type === "UnaryExpression"))
        return;
      if (generate(node).includes("__results__")) return;

      console.log("found candidate", generate(node));
      console.log(++hits);

      const id = node._id;

      const original = JSON.parse(JSON.stringify(node));

      node.type = "SequenceExpression" as any;
      (node as unknown as SequenceExpression).expressions = [
        {
          type: "AssignmentExpression",
          operator: "=",
          left: {
            type: "MemberExpression",
            computed: true,
            object: { type: "Identifier", name: "__results__" } as any,
            property: { type: "Literal", value: id } as any,
          },
          right: { ...original }, // keep original call
        },
        {
          type: "MemberExpression",
          computed: true,
          object: { type: "Identifier", name: "__results__" } as any,
          property: { type: "Literal", value: id } as any,
        } as any,
      ];

      delete (node as any).callee;
      delete (node as any).arguments;
      node._id = id;
    },
  });

  vm.runInContext(utils + generate(ast as any), context);

  hits = 0;
  walk.simple(ast as any, {
    SequenceExpression(node) {
      const result = context.__results__[node._id ?? -1];
      if (result === undefined) return;

			console.log(++hits)
      console.log("replacing", generate(node), "with", JSON.stringify(result));
      Object.assign(node, {
        type: "Literal",
        value: result,
        raw: JSON.stringify(result),
      });
    },
  });

	// fold all binary expressions
	walk.simple(ast as any, {
    BinaryExpression(node: any) {
      if (node.operator !== "+") return;

      function fold(n: any): string | null {
        if (n.type === "Literal" && typeof n.value === "string") return n.value;
        if (n.type === "BinaryExpression" && n.operator === "+") {
          const l = fold(n.left);
          const r = fold(n.right);
          if (l !== null && r !== null) return l + r;
        }
        return null;
      }

      const folded = fold(node);
      if (folded !== null) {
        node.type = "Literal";
        node.value = folded;
        delete (node as any).operator;
        delete (node as any).left;
        delete (node as any).right;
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
