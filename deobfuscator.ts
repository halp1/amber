import * as fs from "fs";
import * as acorn from "acorn";
import * as walk from "acorn-walk";
import prettier from "prettier";

type DeobInfo = {
  deobName: string;
  arrayName: string;
  arrayFuncName: string;
  arrayValues: string[];
  indexOffset: number;
  operator: "-" | "+";
};

/**
 * Parse AST to find the deobfuscation wrapper function, array loader, index offset, and operator.
 */
const parseDeobInfo = (ast: acorn.Node): DeobInfo => {
  let info!: DeobInfo;

  // Detect wrapper function that initializes array and rewrites itself
  walk.simple(ast, {
    FunctionDeclaration(node: any) {
      if (info) return;
      const { id, body } = node;
      if (!id || !body || !body.body) return;
      const fnName = id.name;
      const stmts = body.body;
      // Expect first a VariableDeclaration calling loader, then a ReturnStatement with a SequenceExpression
      if (
        stmts.length >= 2 &&
        stmts[0].type === "VariableDeclaration" &&
        stmts[1].type === "ReturnStatement"
      ) {
        const decl = stmts[0].declarations[0];
        if (decl.id.type === "Identifier" && decl.init?.type === "CallExpression") {
          const arrayName = decl.id.name;
          const arrayFuncName = decl.init.callee.name;
          const retExpr = (stmts[1] as any).argument;
          if (retExpr.type === "SequenceExpression" && retExpr.expressions.length === 2) {
            const assign = retExpr.expressions[0];
            const call = retExpr.expressions[1];
            if (
              assign.type === "AssignmentExpression" &&
              assign.left.type === "Identifier" &&
              assign.left.name === fnName &&
              assign.right.type === "FunctionExpression" &&
              call.type === "CallExpression" &&
              call.callee.name === fnName
            ) {
              // Inspect inner function return for array access
              const innerFn = assign.right;
              const retStmt = innerFn.body.body.find(
                (s: any) => s.type === "ReturnStatement"
              ) as any;
              if (retStmt && retStmt.argument.type === "MemberExpression") {
                const obj = retStmt.argument.object;
                const prop = retStmt.argument.property;
                if (obj.name === arrayName && prop.type === "BinaryExpression") {
                  const operator = prop.operator as "-" | "+";
                  const offsetNode = prop.right;
                  if (
                    offsetNode.type === "Literal" &&
                    typeof offsetNode.value === "number"
                  ) {
                    info = {
                      deobName: fnName,
                      arrayName,
                      arrayFuncName,
                      arrayValues: [],
                      indexOffset: offsetNode.value,
                      operator,
                    };
                  }
                }
              }
            }
          }
        }
      }
    },
  });

  if (!info) throw new Error("Deobfuscation function not found");
  // We now have a non-null DeobInfo
  const result: DeobInfo = info;

  // Extract the array values from the loader function by finding the array literal declaration
  walk.simple(ast, {
    FunctionDeclaration(node: any) {
      if (node.id.name === result.arrayFuncName) {
        for (const stmt of node.body.body) {
          if (stmt.type === "VariableDeclaration") {
            const decl = stmt.declarations[0];
            if (decl.init?.type === "ArrayExpression") {
              result.arrayValues = decl.init.elements.map((e: any) => e.value);
              return;
            }
          }
        }
      }
    },
  });

  if (!result.arrayValues.length) throw new Error("Array values not found");
  return result;
};

/** Evaluate numeric AST nodes for the deobfuscation index calculation */
const evalArg = (node: any): number => {
  if (node.type === "Literal" && typeof node.value === "number") return node.value;
  if (
    node.type === "UnaryExpression" &&
    node.operator === "-" &&
    node.argument.type === "Literal"
  ) {
    return -node.argument.value;
  }
  if (node.type === "BinaryExpression") {
    const left = evalArg(node.left);
    const right = evalArg(node.right);
    switch (node.operator) {
      case "+":
        return left + right;
      case "-":
        return left - right;
      case "*":
        return left * right;
      case "/":
        return left / right;
    }
  }
  throw new Error("Unsupported expression in deobfuscation argument");
};

/** Main entry: parse input, deobfuscate calls, and write output */
async function main() {
  const [, , inputFile, outputFile] = process.argv;
  if (!inputFile) {
    console.error("Usage: ts-node deobfuscator.ts <input.js> [output.js]");
    process.exit(1);
  }

  const code = fs.readFileSync(inputFile, "utf8");
  const ast = acorn.parse(code, {
    ecmaVersion: "latest",
    sourceType: "script",
    ranges: true,
  });
  const info = parseDeobInfo(ast as any);

  const replacements: { start: number; end: number; text: string }[] = [];
  walk.simple(ast, {
    CallExpression(node: any) {
      if (node.callee.type === "Identifier" && node.callee.name === info.deobName) {
        try {
          const val = evalArg(node.arguments[0]);
          const idx =
            info.operator === "-" ? val - info.indexOffset : val + info.indexOffset;
          const strVal = info.arrayValues[idx];
          replacements.push({
            start: node.start,
            end: node.end,
            text: JSON.stringify(strVal),
          });
        } catch {
          // ignore unsupported nodes
        }
      }
    },
  });

  // Apply replacements in reverse to preserve offsets
  let output = code;
  replacements
    .sort((a, b) => b.start - a.start)
    .forEach((r) => {
      output = output.slice(0, r.start) + r.text + output.slice(r.end);
    });

  // Format and write
  const formatted = await prettier.format(output, { parser: "babel" });
  const outPath = outputFile || inputFile.replace(/\.js$/, ".deob.js");
  fs.writeFileSync(outPath, formatted);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
main();
