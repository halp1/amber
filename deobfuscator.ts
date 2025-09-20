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
  BlockStatement,
  CallExpression,
  Expression,
  ExpressionStatement,
  FunctionDeclaration,
  Identifier,
  MemberExpression,
  Node,
  ObjectExpression,
  ReturnStatement,
  SequenceExpression,
  Super,
  VariableDeclaration,
  VariableDeclarator,
} from "acorn";
import {
  bagBody,
  cacheBody,
  constantsBody,
  counterBody,
  mainBody,
  spinRulesBody,
  version2Var,
  versionVar,
  zenithStaticBody,
} from "./test/splice";
import path from "node:path";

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

export const ast = parse(raw, {
  sourceType: "module",
  ecmaVersion: 2022,
});

export let scopeManager!: ReturnType<typeof analyze>;
export const nodeAncestryMap = new Map<number, Node[]>();

export const rebuildScope = () => {
  scopeManager = analyze(ast as any, {
    sourceType: "module",
    ecmaVersion: 2022,
  });

  let nextID = 0;

  walk.fullAncestor(ast as any, (node, state, ancestors) => {
    const id = nextID++;
    (node as any)._id = id;
    nodeAncestryMap.set(id, [...ancestors]);
  });
};

rebuildScope();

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

vm.createContext(context);

// step 1: run the file to get all top-level declarations
vm.runInContext(utils + raw, context);

export const grabScope = (node: Node) =>
  [node, ...nodeAncestryMap.get((node as any)._id)!]
    .map((n) => scopeManager.acquire(n as any, true))
    .find((s) => s);

function bringFunctionInScope(node: FunctionDeclaration) {
  const parent = nodeAncestryMap.get(node._id!)?.at(-2);
  if (!parent || parent.type === "Program") return false;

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
        const code = bringFunctionInScope(defNode as FunctionDeclaration);
        if (code) {
          scopingCode += code + "\n";
        }
      } else {
        scopingCode += "let " + generate(defNode) + ";\n";
      }
    },
  });

  scopingCode += "return " + generate(node);
  scopingCode += `\n})();\n`;

  return scopingCode;
}

export function evalCall(node: CallExpression) {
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
    // if (defNode.params.length !== 5) return false;
    const scopingCode = bringFunctionInScope(defNode);
    if (scopingCode) raw = scopingCode;
  }

  raw += "\n" + definitions.join(";\n");
  raw += `\n${generate(node)};`;

  try {
    return vm.runInContext(raw, customContext);
  } catch (e) {
    console.log("Code for below error:");
    console.log(raw);
    throw e;
  }
}

export let hits = 0;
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
      if (!args.every((a) => a.type === "Literal" || a.type === "MemberExpression")) {
        const func = prop.value;
        if (func.body.body.length !== 1 && func.body.body[0].type !== "ReturnStatement")
          return;
        const ret = func.body.body[0] as ReturnStatement;
        const paramNames = func.params.map((p) => (p as Identifier).name);

        const arg = JSON.parse(JSON.stringify(ret.argument));

        if (arg)
          walk.simple(arg as any, {
            Identifier(idNode) {
              if (!paramNames.includes(idNode.name)) return;
              const index = paramNames.indexOf(idNode.name);
              Object.assign(idNode, args[index]);
            },
          });
        else return;

        Object.assign(parent, arg);
        // for some reason this fucks this up real bad so we have to rebuild ancestry
        rebuildScope();

        return;
      }

      console.log("starting eval of", generate(parent));

      for (const arg of args) {
        console.log("arg", generate(arg), arg.type);
        if (arg.type === "MemberExpression") {
          if (arg.object.type === "MemberExpression") {
            // swap the call for the body, with args matched and replaced
            const func = prop.value;
            if (
              func.body.body.length !== 1 &&
              func.body.body[0].type !== "ReturnStatement"
            )
              return;
            const ret = func.body.body[0] as ReturnStatement;
            const paramNames = func.params.map((p) => (p as Identifier).name);

            if (ret.argument)
              walk.simple(ret.argument as any, {
                Identifier(idNode) {
                  if (!paramNames.includes(idNode.name)) return;
                  const index = paramNames.indexOf(idNode.name);
                  Object.assign(idNode, args[index]);
                },
              });
            else return;

            Object.assign(parent, ret.argument);
            return;
          }
          if (arg.object.type === "ThisExpression" || arg.object.type === "Super") {
            console.log("skipping this/super member expression: ", generate(arg));
            continue;
          }
          handleMemberExpression(arg);
          console.log("arg after", generate(arg), arg.type);
        }
      }
      const call: CallExpression = {
        type: "CallExpression",
        callee: prop.value,
        arguments: args,
      } as any;
      console.log("function eval:", generate(call), "from", generate(node));

      const customContext = vm.createContext(Object.assign({}, context));
      try {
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
      } catch (e) {
        if (e instanceof ReferenceError || (e as any).name === "ReferenceError")
          return console.error(e);
        throw e;
      }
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
            a.type === "BinaryExpression" ||
            a.type === "AssignmentExpression"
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
        (node.expressions
          .slice(0, node.expressions.length - 1)
          .every((expr) => expr.type === "AssignmentExpression") &&
          node.expressions.at(-1)?.type === "Literal") ||
        node.expressions.at(-1)?.type === "BinaryExpression"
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
  console.log("members swapped");

  // step 6: eval any if statements we can
  walk.simple(ast as any, {
    IfStatement(node) {
      // check to see if we can evaluate
      let validTypes: Expression["type"][] = [
        "BinaryExpression",
        "ChainExpression",
        "ConditionalExpression",
        "Literal",
        "TemplateLiteral",
        "LogicalExpression",
        "ParenthesizedExpression",
        "SequenceExpression",
        "UnaryExpression",
      ];

      let valid = true;
      walk.full(node.test, (node) => {
        if (!validTypes.includes(node.type as any)) {
          valid = false;
        }
      });

      if (!valid) return;

      // evaluate!
      const result: boolean = vm.runInContext(generate(node.test), context);

      if (result) {
        // keep in scope with a block statement, drop everything else
        Object.assign(node, {
          type: "BlockStatement",
          body: [node.consequent],
          start: 0,
          end: 0,
        } satisfies BlockStatement);
      } else {
        // check for an else/else if
        if (node.alternate) {
          Object.assign(node, node.alternate);
        } else {
          Object.assign(node, {
            type: "EmptyStatement",
            start: 0,
            end: 0,
          });
        }
      }
    },
    ConditionalExpression(node) {
      let validTypes: Expression["type"][] = [
        "BinaryExpression",
        "ChainExpression",
        "ConditionalExpression",
        "Literal",
        "TemplateLiteral",
        "LogicalExpression",
        "ParenthesizedExpression",
        "SequenceExpression",
        "UnaryExpression",
      ];

      let valid = true;
      walk.full(node.test, (node) => {
        if (!validTypes.includes(node.type as any)) {
          valid = false;
        }
      });

      if (!valid) return;

      // evaluate!
      const result: boolean = vm.runInContext(generate(node.test), context);

      if (result) {
        // switcheroo
        Object.assign(node, node.consequent);
      } else {
        // check for an else/else if
        Object.assign(node, node.alternate);
      }
    },
  });
  console.log("if statements evaluated");

  // tetrio specific garbage (step 6.5)
  walk.simple(ast as any, {
    CallExpression(node) {
      const expr = /(\w+)\.push\(\1\.shift\(\)\);/;
      if (expr.test(generate(node)) || generate(node).includes("setInterval")) {
        console.log("splice out", generate(node));
        Object.assign(node, {
          type: "EmptyStatement",
          start: 0,
          end: 0,
        });
      }
    },
  });

  // step 7: remove unused variable and function declarations, until there are none left
  let changed = false;
  do {
    changed = false;

    rebuildScope();

    walk.simple(ast as any, {
      VariableDeclarator(node) {
        const scope = grabScope(node.id);
        const def = findVariable(scope!, node.id as Identifier);
        if (def?.references?.every((r) => !r.isRead())) {
          // yes, we can remove it
          const parent = nodeAncestryMap.get((node as any)._id)!.at(-2)!;
          if (parent.type === "VariableDeclaration") {
            // parent is the declaration, we need to remove this from the declarations list
            (parent as VariableDeclaration).declarations = (
              parent as VariableDeclaration
            ).declarations.filter((d) => d !== node);
            // remove empty declarations
            if ((parent as VariableDeclaration).declarations.length === 0) {
              Object.assign(parent, {
                type: "EmptyStatement",
                start: 0,
                end: 0,
              });
            }
          } else {
            // byebye!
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
        if (
          def?.references?.every(
            (r) =>
              !r.isRead() ||
              nodeAncestryMap
                .get((r.identifier as Identifier)._id!)
                ?.slice(0, -1)
                .includes(node)
          )
        ) {
          // get rid of the function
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

  // step 8: swap out computed keys for constant keys (e.x. ['prop'] -> prop)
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

  // step 9: unwrap nested block expressions
  walk.simple(ast as any, {
    BlockStatement(node) {
      if (node.body.length === 1 && node.body[0].type === "BlockStatement") {
        // should be self explanatory
        Object.assign(node, node.body[0]);
      }
    },
  });

  // step 10: if a variable is only used once, swap out the variable for the actual value
  do {
    changed = false;
    rebuildScope();
    walk.simple(ast as any, {
      VariableDeclarator(node) {
        const scope = grabScope(node.id);
        const def = findVariable(scope!, node.id as Identifier);
        if (
          node.init &&
          def?.references?.filter((r) => r.isRead()).length === 1 &&
          def?.references?.filter((r) => r.isWrite()).length === 1
        ) {
          // yes, we can swap
          const value = JSON.parse(JSON.stringify(node.init));
          const parent = nodeAncestryMap.get((node as any)._id)!.at(-2)!;
          if (parent.type === "VariableDeclaration") {
            // parent is the declaration, we need to remove this from the declarations list
            (parent as VariableDeclaration).declarations = (
              parent as VariableDeclaration
            ).declarations.filter((d) => d !== node);
            // remove empty declarations
            if ((parent as VariableDeclaration).declarations.length === 0) {
              Object.assign(parent, {
                type: "EmptyStatement",
                start: 0,
                end: 0,
              });
            }
          } else {
            // byebye!
            Object.assign(node, {
              type: "EmptyStatement",
              start: 0,
              end: 0,
            });
          }

          const ref = def.references.find((r) => r.isRead())!;
          Object.assign(ref.identifier, value);
          changed = true;
        }
      },
    });
  } while (changed);
  console.log("single use variables simplified");

  // step 11: sometimes a single 'void 0;' statement appears, drop those
  walk.simple(ast as any, {
    ExpressionStatement(node) {
      if (
        node.expression.type === "UnaryExpression" &&
        node.expression.operator === "void"
      ) {
        Object.assign(node, {
          type: "EmptyStatement",
          start: 0,
          end: 0,
        });
      }
    },
  });
  console.log("void statements removed");

  // step 12: pull program-level sequences to the top level
  walk.simple(ast as any, {
    ExpressionStatement(node) {
      if (node.expression.type === "SequenceExpression") {
        const seq = node.expression;
        if (seq.expressions.length > 1) {
          // turn into multiple expression statements
          const statements = seq.expressions.map((expr) => ({
            type: "ExpressionStatement" as const,
            expression: expr,
            start: 0,
            end: 0,
          }));
          Object.assign(node, {
            type: "BlockStatement",
            body: statements,
            start: 0,
            end: 0,
          } satisfies BlockStatement);
        }
      }
    },
  });

  // step 3: merge strings (again)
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

  // step 8: swap out computed keys for constant keys (e.x. ['prop'] -> prop)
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
} catch (e) {
  // we still want the result even if we get issues
  // throw e;
  console.error(e);
}

// in tetrio we can drop the last 3 expressions as well
ast.body.splice(ast.body.length - 4, 4);
// and the first 3 also
ast.body.splice(0, 3);

let result = generate(ast as any);

const extensionLoader = ".LoadExtensions(";
const msgpackrName = result
  .slice(result.indexOf(extensionLoader) + extensionLoader.length)
  .slice(0, 1);

const codecName = result.slice(result.indexOf(".SetMsgpackr") - 2).slice(0, 2);

// some more tetrio-specific initializers
result =
  `import * as ${msgpackrName} from "msgpackr";` +
  versionVar +
  version2Var +
  bagBody.replace(/extends [A-Za-z]{1}/, "") +
  spinRulesBody +
  cacheBody +
  constantsBody +
  zenithStaticBody.replace(/extends [A-Za-z]{1}/, "") +
  counterBody.replace(/extends [A-Za-z]{1}/, "") +
  `const e = Buffer;` +
  mainBody.replace(/extends [A-Za-z]{1}/, "") +
  "const n = " +
  (await fs.readFile(path.join(__dirname, "bits.js"))) +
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
).replaceAll("for (;;)", "while (true)");
await fs.writeFile(output, formatted, "utf-8");

console.log("saved to", output);

process.exit(0);
