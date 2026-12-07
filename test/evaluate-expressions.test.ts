import { expect, test } from "bun:test";
import vm from "node:vm";
import { deobfuscate, plugins } from "../src";

test.each([
  ["2n + 3n", "value", 5n],
  ["1 / 0", "value", Infinity],
  ["0 / 0", "value", NaN],
  ["-0", "Object.is(value, -0)", true],
  ["/word/i", 'value.test("WORD")', true],
  ["[1, , 3]", "1 in value", false],
] as const)("constant folding preserves the value of %s", async (expression, check, expected) => {
  const output = await deobfuscate({
    source: `const value = ${expression};`,
    plugins: [plugins.evaluateExpressions()],
  });

  expect(vm.runInNewContext(`${output}\n${check}`)).toBe(expected);
});

test("folding a standalone string expression cannot enable strict mode", async () => {
  const output = await deobfuscate({
    source: 'function isSloppy() { "use " + "strict"; return this !== undefined; }',
    plugins: [plugins.evaluateExpressions()],
  });

  expect(vm.runInNewContext(`${output}\nisSloppy()`)).toBe(true);
});

test("folded negative numbers stay grouped as the base of exponentiation", async () => {
  const output = await deobfuscate({
    source: "const base = 2; const value = (1 - 3) ** base;",
    plugins: [plugins.evaluateExpressions()],
  });

  expect(vm.runInNewContext(`${output}\nvalue`)).toBe(4);
});

test("finite arithmetic and strings still fold in initializers", async () => {
  const output = await deobfuscate({
    source: 'const count = 7 * 6; const name = "Am" + "ber";',
    plugins: [plugins.evaluateExpressions()],
  });

  expect(output).toContain("const count = 42");
  expect(output).toContain('const name = "Amber"');
});
