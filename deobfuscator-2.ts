import fs from "node:fs/promises";
import * as walk from "acorn-walk";
import { parse } from "@typescript-eslint/parser";
import { generate } from "astring";
import { analyze } from "eslint-scope";
import vm from "node:vm";
import { format } from "prettier";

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
  ecmaVersion: "latest",
});

const scopeManager = analyze(ast as any, {
  ecmaVersion: 2020,
  sourceType: "module",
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
    getItem: (key: string) => tetrio.localStorage.items.get(key),
    setItem: (key: string, value: string) => tetrio.localStorage.items.set(key, value),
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

process.exit(0);

function evalNode(node: any): any {
  if (node.type === "CallExpression" && node.arguments.length === 5) {
    const calleeName = node.callee.name;
    if (!calleeName || !(calleeName in context)) return undefined;
    const args = node.arguments.map((a: any) => {
      const val = evalNode(a);
      return val !== undefined ? JSON.stringify(val) : generate(a);
    });
    return vm.runInContext(`${calleeName}(${args.join(",")})`, context);
  } else if (node.type === "Identifier") {
    if (node.name in context) return vm.runInContext(node.name, context);
  } else if (node.type === "Literal") {
    return node.value;
  }
  return undefined;
}

walk.simple(ast as any, {
  CallExpression(node) {
    if (!node.callee || !node.arguments) return;
    if (node.arguments.length !== 5) return;

    const calleeName = (node.callee as any).name;

    try {
      const result = evalNode(node);
      if (result !== undefined) {
        node.type = "Literal" as any;
        (node as any).value = result as any;
        delete (node as any).callee;
        delete (node as any).arguments;
      } else {
        console.log("fail", calleeName);
      }
    } catch (e) {
      console.error(e);
      console.log("fail", calleeName);
    }
  },
});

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
