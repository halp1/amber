import fs from "node:fs/promises";
import { deobfuscate } from "../src";
import vm from "node:vm";
import type * as Prettier from "prettier";
import {
  buildObjects,
  evalFunctions,
  evaluateExpressions,
  evaluateIfStatements,
  inlineVariables,
  mergeStrings,
  removeUnusedDeclarations,
  removeUselessStatements,
  simplifyIfStatements,
  simplifySequences,
  swapComputedKeys,
  swapMembers,
  unwrapBlockStatements,
  unwrapSequences,
} from "../src/plugins";
import * as walk from "acorn-walk";
import { generate } from "astring";
import { format } from "prettier";
import path from "node:path";
import { logger } from "./logger";
import { findVariable } from "eslint-utils";

const log = logger("DEOBF");

const prettierConfig: Prettier.Options = {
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
};

export const context: any = {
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

const source = await fs.readFile(path.join(__dirname, "tetrio.js"), "utf-8");

let result = await deobfuscate({
  source,
  initialContext: vm.createContext(context),
  prettierConfig,
  parseConfig: {
    sourceType: "module",
    ecmaVersion: 2022,
  },
  onProgress({ step, total, type, description }) {
    log.progress(description, step / total);
  },
  plugins: [
    evalFunctions(),
    mergeStrings(),
    simplifySequences(),
    buildObjects(),
    swapMembers(),
    swapMembers(),
    evaluateIfStatements(),
    evaluateExpressions(),
    // tetrio shit
    {
      name: "Remove tetrio-specific garbage",
      apply({ ast }) {
        walk.simple(ast as any, {
          CallExpression(node) {
            const expr = /(\w+)\.push\(\1\.shift\(\)\);/;
            if (expr.test(generate(node))) {
              Object.assign(node, {
                type: "EmptyStatement",
                start: 0,
                end: 0,
              });
            }
          },
        });
      },
    },
    removeUnusedDeclarations(),
    swapComputedKeys(),
    unwrapBlockStatements(),
    swapMembers(),
    inlineVariables(),
    removeUselessStatements(),
    unwrapSequences(),
    mergeStrings(),
    swapComputedKeys(),
    simplifyIfStatements(),
    unwrapSequences(),
  ],
});

log.success("Deobfuscation complete");

const formatted = (
  await format(result, {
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
  })
)
  .replaceAll("for (;;)", "while (true)")
  .replaceAll("!0", "true")
  .replaceAll("!1", "false");
await fs.writeFile("tetrio.deobf.js", formatted, "utf-8");

log.info("saved to tetrio.deobf.js");

process.exit(0);
