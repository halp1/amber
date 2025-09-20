import type { Plugin } from "..";
import * as walk from "acorn-walk";

export const simplifyIfStatements = (): Plugin => ({
  name: "Simplify If Statements",
  apply({ ast }) {
    // match expressions that are x && something and replace it with an if
    walk.simple(ast as any, {
      ExpressionStatement(node) {
        if (
          node.expression.type === "LogicalExpression" &&
          (node.expression.operator === "&&" || node.expression.operator === "||")
        ) {
          const logExp = node.expression;
          Object.assign(node, {
            type: "IfStatement",
            test:
              node.expression.operator === "&&"
                ? logExp.left
                : {
                    type: "UnaryExpression",
                    operator: "!",
                    argument: logExp.left,
                    prefix: true,
                    start: 0,
                    end: 0,
                  },
            consequent: {
              type: "BlockStatement",
              body: [
                {
                  type: "ExpressionStatement",
                  expression: logExp.right,
                  start: 0,
                  end: 0,
                },
              ],
              start: 0,
              end: 0,
            },
            alternate: null,
            start: 0,
            end: 0,
          });
        }
      },
    });
  },
});
