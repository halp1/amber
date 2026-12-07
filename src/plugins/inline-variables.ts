import type {
  Expression,
  Identifier,
  Property,
  VariableDeclaration,
} from "acorn";
import * as walk from "acorn-walk";
import { findVariable } from "eslint-utils";
import type { Plugin } from "..";

const isLiteralCollection = (value: Expression): boolean => {
  if (value.type === "Literal") return true;
  if (value.type === "ArrayExpression") {
    return value.elements.every((element) =>
      !element || (element.type !== "SpreadElement" && isLiteralCollection(element))
    );
  }
  if (value.type === "ObjectExpression") {
    return value.properties.every((property) =>
      property.type === "Property" && !property.computed &&
      property.kind === "init" && !property.method &&
      isLiteralCollection(property.value as Expression)
    );
  }
  return false;
};

export const inlineVariables = (): Plugin => ({
  name: "Inline Single-Use Variables",
  apply({ ast, ancestryMap, getScope, refresh }) {
    let changed = false;
    do {
      changed = false;
      refresh();
      walk.simple(ast as any, {
        VariableDeclarator(node) {
          const value = node.init;
          if (!value || node.id.type !== "Identifier") return;
          if (
            value.type !== "Identifier" &&
            !(value.type === "FunctionExpression" && value.id) &&
            !isLiteralCollection(value)
          ) return;

          const ancestors = ancestryMap.get(node._id!)!;
          const declaration = ancestors.at(-2) as VariableDeclaration | undefined;
          const container = ancestors.at(-3);
          if (
            declaration?.type !== "VariableDeclaration" ||
            (container?.type !== "Program" && container?.type !== "BlockStatement" &&
              container?.type !== "SwitchCase")
          ) return;

          const scope = getScope(node.id);

          let def: ReturnType<typeof findVariable>;
          try {
            def = findVariable(scope!, node.id);
          } catch {
            return;
          }

          if (
            def?.references?.filter((r) => r.isRead()).length === 1 &&
            def?.references?.filter((r) => r.isWrite()).length === 1
          ) {
            const ref = def.references.find((r) => r.isRead())!;
            const read = ref.identifier as unknown as Identifier;
            // A refresh assigns IDs in traversal order, including for nodes without source offsets.
            if (read._id! < node._id!) return;

            if (value.type === "Identifier") {
              const origin = findVariable(getScope(value)!, value.name);
              const destination = findVariable(getScope(read)!, value.name);
              if (
                !origin ||
                origin !== destination ||
                origin.references.some((r) => r.isWrite() && (
                  !r.init || (r.identifier as unknown as Identifier)._id! > value._id!
                ))
              ) return;
            }

            const usage = ancestryMap.get(read._id!)?.at(-2);
            if (
              usage?.type === "ExpressionStatement" &&
              value.type === "Literal" && typeof value.value === "string"
            ) return;

            if (usage?.type === "Property" && (usage as Property).shorthand) {
              if (ref.identifier.name === "__proto__") return;
              (usage as Property).shorthand = false;
            }

            declaration.declarations = declaration.declarations.filter((d) => d !== node);
            if (declaration.declarations.length === 0) {
              Object.assign(declaration, {
                type: "EmptyStatement",
                start: 0,
                end: 0,
              });
            }

            Object.assign(read, {
              ...value,
              _id: read._id,
              start: read.start,
              end: read.end,
              range: ref.identifier.range,
            });
            changed = true;
          }
        },
      });
    } while (changed);
  },
});
