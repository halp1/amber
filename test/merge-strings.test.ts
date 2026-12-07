import { expect, test } from "bun:test";
import vm from "node:vm";
import { deobfuscate, plugins } from "../src";

test("merging strings cannot turn an expression into a directive", async () => {
  const output = await deobfuscate({
    source: 'function isSloppy() { "use " + "strict"; return this !== undefined; }',
    plugins: [plugins.mergeStrings()],
  });

  expect(vm.runInNewContext(`${output}\nisSloppy()`)).toBe(true);
});

test("string concatenation still folds in initializers", async () => {
  const output = await deobfuscate({
    source: 'const name = "Am" + "ber";',
    plugins: [plugins.mergeStrings()],
  });

  expect(output).toContain('const name = "Amber"');
});
