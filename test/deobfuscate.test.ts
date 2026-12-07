import { expect, test } from "bun:test";
import { parse } from "@typescript-eslint/parser";
import { deobfuscate } from "../src";

test("each plugin can read the scope manager for the current AST", async () => {
  const names: string[][] = [];
  const output = await deobfuscate({
    source: "const original = 1;",
    plugins: [
      {
        name: "Replace program",
        apply(plugin) {
          names.push(plugin.scopeManager.scopes.flatMap((scope) => [...scope.set.keys()]));
          plugin.refresh(parse("const replacement = 2;", { sourceType: "module" }));
          names.push(plugin.scopeManager.scopes.flatMap((scope) => [...scope.set.keys()]));
        },
      },
      {
        name: "Read replacement scope",
        apply({ scopeManager }) {
          names.push(scopeManager.scopes.flatMap((scope) => [...scope.set.keys()]));
        },
      },
    ],
  });

  expect(names).toEqual([["original"], ["replacement"], ["replacement"]]);
  expect(output).toContain("const replacement = 2");
});
