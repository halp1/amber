import { expect, test } from "bun:test";
import vm from "node:vm";
import { deobfuscate, plugins } from "../src";

test.each([
  ['["constructor"] = 42', "new Example().constructor", 42],
  ['static ["constructor"] = 42', "Example.constructor", 42],
  ['["constructor"]() { this.called = true; }', "new Example().called", undefined],
  ['get ["constructor"]() { return 42; }', "new Example().constructor", 42],
] as const)("class key %s keeps its meaning", async (member, expression, expected) => {
  const output = await deobfuscate({
    source: `class Example { ${member} }`,
    plugins: [plugins.swapComputedKeys()],
  });

  expect(vm.runInNewContext(`${output}\n${expression}`)).toBe(expected);
});

test.each(['static ["prototype"] = 42', 'static ["prototype"]() {}'])(
  "class key %s remains valid syntax",
  async (member) => {
    const output = await deobfuscate({
      source: `class Example { ${member} }`,
      plugins: [plugins.swapComputedKeys()],
    });

    expect(() => new vm.Script(output)).not.toThrow();
  },
);
