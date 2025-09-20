import type { BlockStatement } from "acorn";
import type { Plugin } from "..";
import * as walk from "acorn-walk";

export const unwrapSequences = (): Plugin => ({
  name: "Unwrap Sequences",
  apply({ ast }) {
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
  },
});
