import { expect, test } from "bun:test";
import vm from "node:vm";
import { deobfuscate, plugins } from "../src";

test.each(["10", "5 + 5"])(
  "keeps an assignment before the sequence result %s",
  async (result) => {
    const output = await deobfuscate({
      source: `let count = 0; const value = (count = 1, ${result});`,
      plugins: [plugins.simplifySequences()],
    });

    expect(vm.runInNewContext(`${output}\ncount + value`)).toBe(11);
  },
);

test("still simplifies a sequence with a discarded literal", async () => {
  const output = await deobfuscate({
    source: "const value = (0, 5 + 5);",
    plugins: [plugins.simplifySequences()],
  });

  expect(output).toContain("const value = 5 + 5");
});

test("a string at the end of a sequence cannot become a directive", async () => {
  const output = await deobfuscate({
    source: 'function isSloppy() { (0, "use strict"); return this !== undefined; }',
    plugins: [plugins.simplifySequences()],
  });

  expect(vm.runInNewContext(`${output}\nisSloppy()`)).toBe(true);
});
