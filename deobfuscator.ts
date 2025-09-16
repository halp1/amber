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

const raw = await fs.readFile(input, "utf-8");
const ast = parse(raw, {
  sourceType: "module",
  ecmaVersion: "latest",
});

const scopeManager = analyze(ast as any, {
  ecmaVersion: 2020,
  sourceType: "module",
});

const context: any = {};
vm.createContext(context);

const allFunctions: Record<string, any[]> = {};
const allObjects: Record<string, any> = {};
const nonPureFunctions = new Set(["wriggle"]);
let initializationIIFE: any = null;

scopeManager.scopes.forEach((scope) => {
  scope.variables.forEach((v) => {
    if (!allFunctions[v.name]) allFunctions[v.name] = [];
		if (!allObjects[v.name]) allObjects[v.name] = [];
    v.defs.forEach((def) => {
      if (
        def.node.type === "FunctionDeclaration" ||
        (def.node.type === "VariableDeclarator" &&
          def.node.init &&
          (def.node.init.type === "FunctionExpression" ||
            def.node.init.type === "ArrowFunctionExpression"))
      ) {
        allFunctions[v.name].push(def.node);
      }
			
      if (
        def.node.type === "VariableDeclarator" &&
        def.node.init &&
        def.node.init.type === "ObjectExpression"
      ) {
        allObjects[v.name].push(def.node);
      }
    });
  });
});

(ast as any).body.forEach((node: any, index: number, arr: any[]) => {
  if (
    node.type === "ExpressionStatement" &&
    node.expression.type === "CallExpression" &&
    node.expression.callee.type === "FunctionExpression"
  ) {
    initializationIIFE = generate(node.expression);
    arr[index] = { type: "EmptyStatement" };
  }
});


scopeManager.scopes.forEach((scope) => {
  scope.variables.forEach((v) => {
    v.defs.forEach((def) => {
      try {
        if (def.node.type === "VariableDeclarator" && def.node.init) {
          const name = v.name;
          const init = def.node.init;
          const code = `var ${name} = ${generate(init)};`;
          vm.runInContext(code, context);
        }
      } catch {}
    });
  });
});

for (const fnName in allFunctions) {
  allFunctions[fnName].forEach((fnNode) => {
    try {
      const fnCode =
        fnNode.type === "FunctionDeclaration"
          ? generate(fnNode)
          : `const ${fnName} = ${generate((fnNode as any).init)};`;
      vm.runInContext(fnCode, context);
    } catch {}
  });
}

if (initializationIIFE) {
  try {
    vm.runInContext(initializationIIFE, context);
  } catch (e) {
    console.error("Initialization IIFE failed", e);
  }
}

// process.exit(0);

function evalNode(node: any): any {
  if (node.type === "CallExpression" && node.arguments.length === 5) {
    const calleeName = node.callee.name;
    if (!calleeName || !(calleeName in context)) return undefined;
    if (nonPureFunctions.has(calleeName)) return undefined;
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
    if (nonPureFunctions.has(calleeName)) {
      console.log("Skipped non-pure function", calleeName);
      return;
    }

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

walk.simple(ast as any, {
  BinaryExpression(node) {
    if (node.operator !== "+") return;

    function flatten(node: any): any[] {
      if (node.type === "BinaryExpression" && node.operator === "+") {
        return [...flatten(node.left), ...flatten(node.right)];
      } else if (node.type === "Literal" && typeof node.value === "string") {
        return [node.value];
      } else {
        return [null];
      }
    }

    const parts = flatten(node);
    if (parts.every((p) => typeof p === "string")) {
      node.type = "Literal" as any;
      (node as any).value = parts.join("");
      delete (node as any).left;
      delete (node as any).right;
      delete (node as any).operator;
    }
  },
});

// remove unused variables and functions

let changed = true;

let forceRemoveFunctions = new Set<string>([...nonPureFunctions, "kagari"]);

while (changed) {
  const usedIdentifiers = new Set<string>();

  walk.simple(ast as any, {
    Identifier(node) {
      usedIdentifiers.add(node.name);
    },
  });

  changed = false;

  walk.simple(ast as any, {
    VariableDeclaration(node, state) {
      const before = node.declarations.length;
      node.declarations = node.declarations.filter((decl: any) =>
        usedIdentifiers.has(decl.id.name)
      );
      if (node.declarations.length !== before) changed = true;
      if (node.declarations.length === 0) {
        node.type = "EmptyStatement" as any;
        delete (node as any).declarations;
      }
    },
    FunctionDeclaration(node) {
      if (
        !usedIdentifiers.has(node.id?.name!) ||
        forceRemoveFunctions.has(node.id?.name!)
      ) {
        node.type = "EmptyStatement" as any;
        delete (node as any).id;
        delete (node as any).body;
        changed = true;
      }
    },
  });
}

walk.simple(ast as any, {
  MemberExpression(node: any) {
    if (!node.computed)
      return console.log("not computed", node.object.name, node.property.name);
    if (node.property.type !== "Literal")
      return console.log("not literal", node.object.name, node.property.name);
    if (node.object.type !== "Identifier" && node.object.type !== "MemberExpression")
      return console.log("not identifier or member expression", node.object.type);

    function resolve(obj: any, ctx: any): any {
      if (obj.type === "Identifier") {
        console.log("resolve ident", obj.name);
        return ctx[obj.name];
      }
      if (obj.type === "MemberExpression") {
        const base = resolve(obj.object, ctx);
        if (!base) return undefined;
        if (obj.computed && obj.property.type === "Literal")
          return base[obj.property.value];
        if (!obj.computed && obj.property.type === "Identifier")
          return base[obj.property.name];
      }
      console.log("Not member or ident", obj.type);
      return undefined;
    }

    const baseVal = resolve(node.object, context);
    console.log("resolve", node.object.name, node.property.value, baseVal);
    if (baseVal === undefined) return;
    const val = baseVal[node.property.value];
    if (val === undefined) return;
    if (typeof val === "function") return;

    node.type = "Literal" as any;
    node.value = val;
    delete (node as any).object;
    delete (node as any).property;
    delete (node as any).computed;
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
  filepath: "/home/halp/teto-worlds/deobfuscator.ts",
});
await fs.writeFile(output, formatted, "utf-8");
