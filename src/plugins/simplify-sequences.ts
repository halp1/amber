import * as walk from "acorn-walk";
import type { Plugin } from "..";

export const simplifySequences = (): Plugin => ({
  name: "Simplify Sequences",
  apply({ ast }) {
    walk.simple(ast as any, {
      SequenceExpression(node) {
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
  },
});
