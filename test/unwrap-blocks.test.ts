import { expect, test } from "bun:test";
import vm from "node:vm";
import { deobfuscate, plugins } from "../src";

test("a nested block can shadow a function parameter", async () => {
  const output = await deobfuscate({
    source: "function getValue(value) { { let value = 2; return value; } }",
    plugins: [plugins.unwrapBlockStatements()],
  });

  expect(vm.runInNewContext(`${output}\ngetValue(1)`)).toBe(2);
});

test("a nested block can shadow a catch parameter", async () => {
  const output = await deobfuscate({
    source: "let value; try { throw 1; } catch (reason) { { let reason = 2; value = reason; } }",
    plugins: [plugins.unwrapBlockStatements()],
  });

  expect(vm.runInNewContext(`${output}\nvalue`)).toBe(2);
});

test("unwrapping blocks cannot promote a string into a function directive", async () => {
  const output = await deobfuscate({
    source: 'function isSloppy() { { "use strict"; return this !== undefined; } }',
    plugins: [plugins.unwrapBlockStatements()],
  });

  expect(vm.runInNewContext(`${output}\nisSloppy()`)).toBe(true);
});
