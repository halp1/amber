import fs from "node:fs/promises";
import * as walk from "acorn-walk";
import { parse } from "@typescript-eslint/parser";
import { generate } from "astring";
import { analyze } from "eslint-scope";
import { findVariable } from "eslint-utils";
import vm from "node:vm";
import { format } from "prettier";
import type {
  AssignmentExpression,
  CallExpression,
  Expression,
  FunctionDeclaration,
  Identifier,
  MemberExpression,
  Node,
  ObjectExpression,
  Super,
  VariableDeclaration,
  VariableDeclarator,
} from "acorn";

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
const raw = (await fs.readFile(input, "utf-8"))
  .replaceAll("!0", "true")
  .replaceAll("!1", "false");

const ast = parse(raw, {
  sourceType: "module",
  ecmaVersion: 2022,
});

let scopeManager!: ReturnType<typeof analyze>;

const rebuildScope = () => {
  scopeManager = analyze(ast as any, {
    sourceType: "module",
    ecmaVersion: 2022,
  });
};

rebuildScope();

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

    // the script sometimes detects deobfuscation functoins being called inside other deobfuscation functions, avoid this
    if (
      defNode?.type === "FunctionDeclaration" ||
      defNode?.type === "FunctionExpression"
    ) {
      abort = true;
      return;
    }
    if (defNode) {
      if (
        defNode.type === "VariableDeclarator" &&
        (defNode as VariableDeclarator).init === null
      ) {
        // if there are variables that aren't defined explicitly, we have to find the original definition, and then make sure to recursively define other variables used in the definition
        const firstWrite = def?.references?.find((r) => r.isWrite())?.writeExpr;
        const target = nodeAncestryMap.get((firstWrite as Node)?._id!)?.at(-2)!;
        const expr = target as AssignmentExpression;
        walk.simple(expr.right, {
          Identifier(node) {
            define(node);
          },
        });
        if (target) {
          definitions.push(generate(target));
        }
        return;
      } else {
        // otherwise its chill we just do it normally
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

  return vm.runInContext(raw, customContext);
}

let hits = 0;
const handleMemberExpression = (node: MemberExpression) => {
  if (node.property.type === "Literal" && typeof node.property.value !== "string") return;
  if (node.object.type !== "Identifier") return;

  const scope = grabScope(node.object);
  const def = findVariable(scope!, node.object);
  const defNode = def?.defs?.[0]?.node as VariableDeclarator;
  if (!defNode) return;
  if (defNode.init?.type === "Identifier") {
    // sometimes, we get n = {}, x = n, x['prop']. Handle this case
    const scope2 = grabScope(defNode.init); 
    const def2 = findVariable(scope2!, defNode.init);
    const defNode2 = def2?.defs?.[0]?.node as VariableDeclarator;
    if (defNode2 && defNode2.init?.type === "ObjectExpression") {
      Object.assign(defNode.init, defNode2.init);
    }
  }
  if (defNode.init?.type !== "ObjectExpression") return;

  if (node.property.type === "SequenceExpression") {
    // replace with just the last expression
    Object.assign(node, {
      ...node,
      property: node.property.expressions.at(-1)!,
    });
  }

  const propName = (node.property as any).value as string;

  // constant/identifier member values
  const prop = defNode.init.properties.find((p) => {
    if (p.type !== "Property") return false;
    if (p.key.type === "Literal") {
      return p.key.value === propName;
    } else if (p.key.type === "Identifier") {
      return p.key.name === propName;
    }
    return false;
  });

  if (prop && prop.type === "Property") {
    console.log(++hits);
    if (prop.value.type === "Literal") {
      console.log("swap", generate(node), "->", prop.value.value);
      Object.assign(node, {
        type: "Literal",
        value: prop.value.value,
        raw: JSON.stringify(prop.value.value),
      });
      return;
    } else if (prop && prop.value.type === "FunctionExpression") {
      // get arguments of the call
      const ancestry = nodeAncestryMap.get((node as any)._id)!;
      const parent = ancestry.at(-2)!;
      if (parent.type !== "CallExpression") return;
      if ((parent as CallExpression).callee !== node) return;

      const args = (parent as CallExpression).arguments;
      if (
        !args.every(
          (a) =>
            a.type === "Literal" ||
            //   a.type === "Identifier" ||
            a.type === "MemberExpression"
        )
      )
        return console.log("bad args:", generate(parent));

      console.log("starting eval of", generate(parent));

      for (const arg of args) {
        console.log("arg", generate(arg), arg.type);
        if (arg.type === "MemberExpression") {
					if (arg.object.type === "MemberExpression") return console.log("skipping nested member expression: ", generate(arg));
          if (arg.object.type === "ThisExpression" || arg.object.type === "Super") {
            console.log("skipping this/super member expression: ", generate(arg));
            continue;
          }
          handleMemberExpression(arg);
          console.log("arg after", generate(arg), arg.type);
        }

        if (arg.type === "Identifier") {
          const scope = grabScope(arg);
          const def = findVariable(scope!, arg);
          const defNode = def?.defs?.[0]?.node as VariableDeclarator;
          // variable isnt defined = this is a red herring
          if (!defNode) return;
          Object.assign(arg, defNode.init ?? defNode);
          // if (defNode?.init?.type === "Literal") {
          //   Object.assign(arg, {
          //     type: "Literal",
          //     value: defNode.init.value,
          //     raw: JSON.stringify(defNode.init.value),
          //   });
          // }
        }
      }
      const call: CallExpression = {
        type: "CallExpression",
        callee: prop.value,
        arguments: args,
      } as any;
      console.log("function eval:", generate(call), "from", generate(node));

      const customContext = vm.createContext(Object.assign({}, context));
      const val = vm.runInContext(`(${generate(call)})`, customContext);

      console.log("swap", generate(parent), "->", val);

      if (typeof val === "function") {
        const src = val.toString();
        const ast = parse(src, { ecmaVersion: 2022, sourceType: "module" });
        const node = ast.body[0];

        Object.assign(parent, node);
        console.log("turned", val, "into", generate(node));
      } else {
        Object.assign(parent, {
          type: "Literal",
          value: val,
          raw: JSON.stringify(val),
        });
      }
      return;
    } else {
      console.log("mismatch:", propName, "in", generate(defNode));
    }
  }
};

// step 2: get rid of all the top level obfuscation
try {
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

      const val = evalCall(node);
      if (val === false) return;
      if (
        typeof val !== "string" &&
        typeof val !== "number" &&
        typeof val !== "boolean"
      ) {
        return;
      }

      Object.assign(node, {
        type: "Literal",
        value: val,
        raw: JSON.stringify(val),
      });
    },
  });

  console.log("functions swapped");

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

  console.log("strings merged");

  // step 4: get rid of assignment sequence expressions that have been evaluated
  walk.simple(ast as any, {
    SequenceExpression(node) {
      // console.log(generate(node));
      // console.log(node.expressions)
      if (
        node.expressions
          .slice(0, node.expressions.length - 1)
          .every((expr) => expr.type === "AssignmentExpression") &&
        node.expressions.at(-1)?.type === "Literal"
      ) {
        Object.assign(node, node.expressions.at(-1));
      }
    },
  });
  console.log("sequences simplified");

  // step 4: build objects
  walk.simple(ast as any, {
    MemberExpression(node) {
      if (
        (node.property.type === "Literal" && typeof node.property.value !== "string") ||
        !node.computed
      )
        return;

      const ancestors = nodeAncestryMap.get((node as any)._id)!;
      const parent = ancestors.at(-2)!;
      const container = ancestors.at(-3)!;

      if (parent.type !== "AssignmentExpression") return;
      if ((parent as AssignmentExpression).left !== node) return;

      if (node.property.type === "SequenceExpression") {
        // replace with just the last expression
        Object.assign(node, {
          ...node,
          property: node.property.expressions.at(-1)!,
        });
      }

      const scope = grabScope(node.object);
      const def = findVariable(scope!, node.object as Identifier);
      const defNode = def?.defs?.[0]?.node as VariableDeclarator;
      if (!defNode) return;

      console.log("build", generate(node), "in", generate(defNode));

      if (defNode.init?.type !== "ObjectExpression") {
        return;
      }

      const props = (defNode.init as ObjectExpression).properties;

      const propName = (node.property as any).value as string;

      let prop = props.find((p) => {
        if (p.type !== "Property") return false;
        if (p.key.type === "Literal") {
          return p.key.value === propName;
        } else if (p.key.type === "Identifier") {
          return p.key.name === propName;
        }
        return false;
      });

      if (!prop) {
        props.push({
          type: "Property",
          key: node.property as Expression,
          value: (parent as AssignmentExpression).right,
          kind: "init",
          method: false,
          shorthand: false,
          computed: false,
          start: 0,
          end: 0,
        });

        // fully remove parent from the tree
        if (container.type === "SequenceExpression") {
          // if its in a sequence expression, remove it from the expressions list
          const seq = container as any;
          seq.expressions = seq.expressions.filter((e: Node) => e !== parent);
          if (seq.expressions.length === 0) {
            Object.assign(seq, {
              type: "UnaryExpression",
              operator: "void",
              prefix: true,
              argument: {
                type: "Literal",
                value: 0,
                raw: "0",
              },
            });
          }
        } else {
          Object.assign(parent, {
            type: "EmptyStatement",
            start: 0,
            end: 0,
          });
          return;
        }
      }
    },
  });

  // step 5: swap out member expressions for actual values/function evals (e.x. obj['prop'] -> actual value)
  walk.simple(ast as any, {
    MemberExpression(node) {
      handleMemberExpression(node);
    },
  });

  // step 6: remove unused variable and function declarations, until there are none left
  let changed = false;
  do {
    changed = false;

    rebuildScope();

    walk.simple(ast as any, {
      VariableDeclarator(node) {
        const scope = grabScope(node.id);
        const def = findVariable(scope!, node.id as Identifier);
        if (def?.references?.every((r) => !r.isRead())) {
          const parent = nodeAncestryMap.get((node as any)._id)!.at(-2)!;
          if (parent.type === "VariableDeclaration") {
            (parent as VariableDeclaration).declarations = (
              parent as VariableDeclaration
            ).declarations.filter((d) => d !== node);
            if ((parent as VariableDeclaration).declarations.length === 0) {
              Object.assign(parent, {
                type: "EmptyStatement",
                start: 0,
                end: 0,
              });
            }
          } else {
            Object.assign(node, {
              type: "EmptyStatement",
              start: 0,
              end: 0,
            });
          }
          changed = true;
        }
      },
      FunctionDeclaration(node) {
        const scope = grabScope(node.id!);
        const def = findVariable(scope!, node.id as Identifier);
        if (def?.references?.every((r) => !r.isRead())) {
          Object.assign(node, {
            type: "EmptyStatement",
            start: 0,
            end: 0,
          });
          changed = true;
        }
      },
    });
  } while (changed);
} catch (e) {
  // throw e;
  console.error(e);
}

// step 6: swap out computed keys for constant keys (e.x. ['prop'] -> prop)
walk.simple(ast as any, {
  PropertyDefinition(node) {
    if (
      node.computed &&
      node.key.type === "Literal" &&
      typeof node.key.value === "string"
    ) {
      const name = node.key.value;
      // some sort of chatgpt generated regex that works
      if (/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(name)) {
        node.key = { type: "Identifier", name, start: 0, end: 0 };
        node.computed = false;
      }
    }
  },
  MethodDefinition(node) {
    if (
      node.computed &&
      node.key.type === "Literal" &&
      typeof node.key.value === "string"
    ) {
      const name = node.key.value;
      // some sort of chatgpt generated regex that works
      if (/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(name)) {
        node.key = { type: "Identifier", name, start: 0, end: 0 };
        node.computed = false;
      }
    }
  },
  MemberExpression(node) {
    if (
      node.computed &&
      node.property.type === "Literal" &&
      typeof node.property.value === "string"
    ) {
      const name = node.property.value;
      // some sort of chatgpt generated regex that works
      if (/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(name)) {
        node.property = { type: "Identifier", name, start: 0, end: 0 };
        node.computed = false;
      }
    }
  },
});

console.log("members swapped");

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

console.log("saved to", output);

process.exit(0);
