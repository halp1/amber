import { expect, test } from "bun:test";
import vm from "node:vm";
import { deobfuscate, plugins } from "../src";

test("a single-use BigInt initializer can be inlined", async () => {
  const output = await deobfuscate({
    source: "const value = 7n; globalThis.saved = value;",
    plugins: [plugins.inlineVariables()],
  });

  expect(output).not.toContain("const value");
  expect(vm.runInNewContext(`${output}\nsaved`)).toBe(7n);
});

test("nested literal collections still inline", async () => {
  const output = await deobfuscate({
    source: "const value = { items: [7] }; globalThis.saved = value.items[0];",
    plugins: [plugins.inlineVariables()],
  });

  expect(output).not.toContain("const value");
  expect(vm.runInNewContext(`${output}\nsaved`)).toBe(7);
});

test("inlining a shorthand property value preserves its key", async () => {
  const output = await deobfuscate({
    source: "const item = 7; const obj = { item };",
    plugins: [plugins.inlineVariables()],
  });

  expect(output).not.toContain("const item");
  expect(vm.runInNewContext(`${output}\nobj.item`)).toBe(7);
});

test("the __proto__ shorthand keeps an ordinary own property", async () => {
  const output = await deobfuscate({
    source: "const __proto__ = 7; const obj = { __proto__ };",
    plugins: [plugins.inlineVariables()],
  });

  expect(vm.runInNewContext(`${output}\nObject.hasOwn(obj, "__proto__") && obj.__proto__`)).toBe(7);
});

test("a read before a var initializer still sees undefined", async () => {
  const output = await deobfuscate({
    source: "globalThis.saved = item; var item = 7;",
    plugins: [plugins.inlineVariables()],
  });

  expect(vm.runInNewContext(`${output}\nsaved`)).toBeUndefined();
});

test.each([
  "let state = 1; const snapshot = state; state = 2; globalThis.saved = snapshot;",
  "const state = 1; const snapshot = state; globalThis.original = state; { const state = 2; globalThis.saved = snapshot; globalThis.other = [state, state]; }",
])("an alias retains its captured value in %s", async (source) => {
  const output = await deobfuscate({
    source,
    plugins: [plugins.inlineVariables()],
  });

  expect(vm.runInNewContext(`${output}\nsaved`)).toBe(1);
});

test.each(["new Box()", "[record()]", "{ item: record() }"])(
  "initializer %s still runs when its single read is skipped",
  async (initializer) => {
    const output = await deobfuscate({
      source: `let calls = 0; function record() { calls++; } class Box { constructor() { record(); } } const box = ${initializer}; if (false) globalThis.saved = box;`,
      plugins: [plugins.inlineVariables()],
    });

    expect(vm.runInNewContext(`${output}\ncalls`)).toBe(1);
  },
);

test("inlining does not remove a public export", async () => {
  const output = await deobfuscate({
    source: "export const item = 7; globalThis.saved = item;",
    plugins: [plugins.inlineVariables()],
  });

  expect(output).toContain("export const item = 7");
});

test("inlining keeps a for loop initializer syntactically valid", async () => {
  const output = await deobfuscate({
    source: "let sum = 0; for (let value = 1; sum < 1;) sum += value;",
    plugins: [plugins.inlineVariables()],
  });

  expect(vm.runInNewContext(`${output}\nsum`)).toBe(1);
});

test("inlining a string into a function cannot enable strict mode", async () => {
  const output = await deobfuscate({
    source: 'const text = "use strict"; function isSloppy() { text; return this !== undefined; }',
    plugins: [plugins.inlineVariables()],
  });

  expect(vm.runInNewContext(`${output}\nisSloppy()`)).toBe(true);
});

test.each(["() => {}", "function () {}"])(
  "initializer %s keeps its inferred function name",
  async (initializer) => {
    const output = await deobfuscate({
      source: `const callback = ${initializer}; globalThis.saved = callback.name;`,
      plugins: [plugins.inlineVariables()],
    });

    expect(vm.runInNewContext(`${output}\nsaved`)).toBe("callback");
  },
);
