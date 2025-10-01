import fs from "node:fs/promises";
import { deobfuscate } from "../src";
import {
  amadeus,
  bagBody,
  cacheBody,
  constantsBody,
  counterBody,
  mainBody,
  spinRulesBody,
  utils,
  version2Var,
  versionVar,
  zenithStaticBody,
} from "./splice";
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
import { parse } from "acorn";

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

// await fs.writeFile("amadeus.js", amadeus, "utf-8");

let result = await deobfuscate({
  source: amadeus,
  initializerSource: utils,
  initialContext: vm.createContext(context),
  prettierConfig,
  parseConfig: {
    sourceType: "module",
    ecmaVersion: 2022,
  },
  onProgress({ step, total, type, description }) {
    log.progress(description, step / total);
  },
  preRun: true,
  plugins: [
    evalFunctions(),
    mergeStrings(),
    simplifySequences(),
    buildObjects(),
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
            if (expr.test(generate(node)) || generate(node).includes("setInterval")) {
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
    {
      name: "Swap out e for Buffer",
      apply({ ast, getScope, refresh }) {
        try {
          const declaration = "const e = Buffer";
          const declarationNode = parse(declaration, {
            sourceType: "module",
            ecmaVersion: 2022,
          }).body[0];
          walk.full(declarationNode as any, (node) => {
            (node as any).range = [node.start, node.end];
          });
          ast.body.splice(0, 0, declarationNode as any);

          refresh();

          walk.simple(ast as any, {
            VariableDeclarator(node) {
              if (node.id.type !== "Identifier" || node.id.name !== "e") return;
              const scope = getScope(node);
              if (!scope) return;

              const def = findVariable(scope!, node.id);

              def?.references?.forEach((r) => {
                if (r.isWrite()) return;
                Object.assign(r.identifier, {
                  type: "Identifier",
                  name: "Buffer",
                });
              });
              throw new Error("done");
            },
          });
        } catch {}
      },
    },
    {
      name: "Trim garbage",
      apply({ ast }) {
        ast.body.splice(ast.body.length - 5, 5);
        // and the first 5 also
        ast.body.splice(0, 6);
      },
    },
  ],
});

log.success("Deobfuscation complete");

const extensionLoader = ".LoadExtensions(";
const msgpackrName = result
  .slice(result.indexOf(extensionLoader) + extensionLoader.length)
  .slice(0, 1);

const codecName = result.slice(result.indexOf(".SetMsgpackr") - 2).slice(0, 2);

// some more tetrio-specific initializers
result =
  [
    `// @ts-nocheck\n\nimport * as ${msgpackrName} from "msgpackr";`,
    versionVar + version2Var,
    bagBody.replace(/extends [A-Za-z]{1}/, ""),
    spinRulesBody,
    cacheBody,
    constantsBody,
    zenithStaticBody.replace(/extends [A-Za-z]{1}/, ""),
    counterBody.replace(/extends [A-Za-z]{1}/, ""),
    mainBody.replace(/extends [A-Za-z]{1}/, ""),
    "const n = ",
    await fs.readFile(path.join(__dirname, "bits.js")),
  ].join("\n\n") +
  result +
  `export { ${codecName} as Codec };`;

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
await fs.writeFile("amadeus.deobf.js", formatted, "utf-8");

log.info("saved to amadeus.deobf.js");

process.exit(0);
