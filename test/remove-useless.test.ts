import { expect, test } from "bun:test";
import vm from "node:vm";
import { deobfuscate, plugins } from "../src";

test("a void statement still evaluates its operand", async () => {
  const output = await deobfuscate({
    source: "let count = 0; void count++; count;",
    plugins: [plugins.removeUselessStatements()],
  });

  const context = vm.createContext({});
  vm.runInContext(output, context);
  expect(vm.runInContext("count", context)).toBe(1);
});

test("removing literal statements preserves strict mode directives", async () => {
  const output = await deobfuscate({
    source: 'function isStrict() { "use strict"; return this === undefined; }',
    plugins: [plugins.removeUselessStatements()],
  });

  expect(vm.runInNewContext(`${output}\nisStrict()`)).toBe(true);
});
