import * as walk from "acorn-walk";
import type { Plugin } from "..";

export const simplifySequences = (): Plugin => ({
  name: "Simplify Sequences",
  apply({ ast }) {
    walk.ancestor(ast as any, {
      SequenceExpression(node, _state, ancestors) {
        const result = node.expressions.at(-1);
        if (result?.type !== "BinaryExpression" && result?.type !== "Literal")
          return;
        if (!node.expressions.slice(0, -1).every((expr) => expr.type === "Literal"))
          return;

        // A bare string expression can become a directive in the generated source.
        if (
          result.type === "Literal" &&
          typeof result.value === "string" &&
          ancestors.at(-2)?.type === "ExpressionStatement"
        ) return;

        Object.assign(node, result);
      },
    });
  },
});
