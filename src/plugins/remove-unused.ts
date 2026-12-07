import type { Identifier, VariableDeclaration } from "acorn";
import { findVariable } from "eslint-utils";
import type { Plugin } from "..";
import * as walk from "acorn-walk";

export const removeUnusedDeclarations = (): Plugin => ({
  name: "Remove Unused Declarations",
  apply({ ast, ancestryMap, getScope, refresh }) {
    let changed = false;
    do {
      changed = false;

      refresh();

      walk.simple(ast as any, {
        VariableDeclarator(node) {
          if (node.id.type !== "Identifier") return;
          if (
            node.init &&
            node.init.type !== "Literal" &&
            node.init.type !== "FunctionExpression" &&
            node.init.type !== "ArrowFunctionExpression"
          ) return;

          const ancestors = ancestryMap.get(node._id!)!;
          const declaration = ancestors.at(-2) as VariableDeclaration;
          const container = ancestors.at(-3);
          if (
            container?.type === "ExportNamedDeclaration" ||
            container?.type === "ForStatement" ||
            container?.type === "ForInStatement" ||
            container?.type === "ForOfStatement"
          ) return;

          const scope = getScope(node.id);
          let def: ReturnType<typeof findVariable>;
          try {
            def = findVariable(scope!, node.id);
          } catch {
            return;
          }
          if (def?.references.every((r) => r.init && r.isWriteOnly())) {
            declaration.declarations = declaration.declarations.filter((d) => d !== node);
            if (declaration.declarations.length === 0) {
              Object.assign(declaration, {
                type: "EmptyStatement",
                start: 0,
                end: 0,
              });
            }
            changed = true;
          }
        },
        FunctionDeclaration(node) {
          const parent = ancestryMap.get(node._id!)?.at(-2);
          if (
            !node.id ||
            parent?.type === "ExportNamedDeclaration" ||
            parent?.type === "ExportDefaultDeclaration"
          ) return;

          const scope = getScope(node.id);
          const def = findVariable(scope!, node.id);
          if (
            def?.references?.every(
              (r) =>
                ancestryMap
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
  },
});
