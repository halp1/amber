import { expect, test } from "bun:test";
import vm from "node:vm";
import { deobfuscate, plugins } from "../src";

test.each([
  "const unused = record();",
  "let unused; unused = record();",
  "function unused() {} unused = record();",
])("an unused binding preserves effects from %s", async (declaration) => {
  const output = await deobfuscate({
    source: `"use strict"; let count = 0; function record() { count++; } ${declaration}`,
    plugins: [plugins.removeUnusedDeclarations()],
  });

  expect(vm.runInNewContext(`${output}\ncount`)).toBe(1);
});

test.each([
  "for (let unused = 0; count < 1; count++) {}",
  "for (const unused of [1]) count++;",
  "for (const unused in { key: 1 }) count++;",
])("an unused loop binding keeps the loop valid in %s", async (loop) => {
  const output = await deobfuscate({
    source: `let count = 0; ${loop}`,
    plugins: [plugins.removeUnusedDeclarations()],
  });

  expect(vm.runInNewContext(`${output}\ncount`)).toBe(1);
});

test.each([
  "export default function () { return 42; }",
  "export default function visible() { return 42; }",
  "export function visible() { return 42; }",
])("unused declaration removal preserves %s", async (source) => {
  const output = await deobfuscate({
    source,
    plugins: [plugins.removeUnusedDeclarations()],
  });

  expect(output).toMatch(/export (?:default )?function/);
});

test("unused literal declarations are still removed", async () => {
  const output = await deobfuscate({
    source: "const unused = 42; export const visible = 7;",
    plugins: [plugins.removeUnusedDeclarations()],
  });

  expect(output).not.toContain("unused");
  expect(output).toContain("export const visible = 7");
});
