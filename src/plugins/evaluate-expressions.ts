import { parseExpressionAt, type Expression } from "acorn";
import * as walk from "acorn-walk";
import { generate } from "astring";
import vm from "node:vm";
import type { Plugin } from "..";

export const evaluateExpressions = (): Plugin => ({
  name: "Evaluate Expressions",
  apply({ ast, context }) {
    const validTypes: Expression["type"][] = [
      "BinaryExpression",
      "ChainExpression",
      "ConditionalExpression",
      "Literal",
      "TemplateLiteral",
      "LogicalExpression",
      "ParenthesizedExpression",
      "SequenceExpression",
      "UnaryExpression",
      "ArrayExpression",
    ];

    walk.fullAncestor(ast as any, (node, _state, ancestors) => {
      if (node.type === "Literal" || !validTypes.includes(node.type as Expression["type"])) return;

      let valid = true;
      try {
        walk.full(node, (node) => {
          if (!validTypes.includes(node.type as any)) {
            throw new Error("Invalid node type");
          }
        });
      } catch {
        valid = false;
      }

      if (!valid) return;

      try {
        const result: unknown = vm.runInContext(generate(node), context);
        let source: string;
        if (typeof result === "bigint") {
          source = `${result}n`;
        } else if (typeof result === "number" && Number.isFinite(result)) {
          source = Object.is(result, -0) ? "-0" : String(result);
        } else if (typeof result === "string") {
          if (ancestors.at(-2)?.type === "ExpressionStatement") return;
          source = JSON.stringify(result);
        } else if (typeof result === "boolean" || result === null) {
          source = String(result);
        } else {
          return;
        }

        const folded = parseExpressionAt(source, 0, { ecmaVersion: 2022 });
        Object.assign(node, { ...folded, start: node.start, end: node.end });
      } catch {}
    });
  },
});
