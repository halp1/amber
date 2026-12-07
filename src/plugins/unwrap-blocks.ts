import type { Plugin } from "..";
import * as walk from "acorn-walk";

export const unwrapBlockStatements = (): Plugin => ({
  name: "Unwrap Nested Block Statements",
  apply({ ast }) {
    walk.ancestor(ast as any, {
      BlockStatement(node, _state, ancestors) {
        const nested = node.body[0];
        if (node.body.length !== 1 || nested?.type !== "BlockStatement") return;

        // Function bodies can introduce directives, and both kinds of body have parameters in scope.
        const parent = ancestors.at(-2);
        if (
          parent?.type === "FunctionDeclaration" ||
          parent?.type === "FunctionExpression" ||
          parent?.type === "ArrowFunctionExpression" ||
          parent?.type === "CatchClause"
        ) return;

        node.body = nested.body;
      },
    });
  },
});
