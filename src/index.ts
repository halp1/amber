import * as walk from "acorn-walk";
import { parse } from "@typescript-eslint/parser";
import { generate } from "astring";
import { analyze, Reference, Scope, Variable } from "eslint-scope";
import vm, { type Context } from "node:vm";
import { format } from "prettier";
import type { Node } from "acorn";

declare module "acorn" {
  interface Node {
    _id?: number;
  }
}

export interface Plugin {
  name: string;
  apply(options: {
    ast: ReturnType<typeof parse>;
    ancestryMap: Map<number, Node[]>;
    scopeManager: ReturnType<typeof analyze>;
    getScope: (node: Node) => Scope<Variable<Reference>, Reference> | null | undefined;
    refresh: () => void;
    context: vm.Context;
  }): void;
}

export const deobfuscate = async (options: {
  source: string;
  plugins: Plugin[];
  initialContext?: Context;
  initializerSource?: string;
  parseConfig?: Parameters<typeof parse>[1];
  prettierConfig?: Parameters<typeof format>[1];
  onProgress?: (progress: {
    step: number;
    total: number;
    type: "plugin" | "system";
    description: string;
  }) => void;
  preRun?: boolean;
}): Promise<string> => {
  const context = options.initialContext ?? vm.createContext({});
  vm.runInContext(options.initializerSource ?? "", context);
  if (options.preRun) vm.runInContext(options.source, context);

  let scopeManager!: ReturnType<typeof analyze>;
  let nodeAncestryMap = new Map<number, Node[]>();

  const ast = parse(
    options.source,
    options.parseConfig ?? {
      sourceType: "module",
      ecmaVersion: 2022,
    }
  );

  let refresh = () => {
    scopeManager = analyze(
      ast as any,
      options.parseConfig ??
        ({
          sourceType: "module",
          ecmaVersion: 2022,
        } as any)
    );

    let nextID = 0;

    walk.fullAncestor(ast as any, (node, state, ancestors) => {
      const id = nextID++;
      (node as any)._id = id;
      nodeAncestryMap.set(id, [...ancestors]);
    });
  };

  refresh();

  const input: Parameters<Plugin["apply"]>[0] = {
    ast,
    ancestryMap: nodeAncestryMap,
    scopeManager,
    getScope: (node: Node) =>
      [...nodeAncestryMap.get((node as any)._id)!.toReversed()]
        .map((n) => scopeManager.acquire(n as any, true))
        .find((s) => s),
    context,
    refresh,
  };

  options.plugins.forEach((plugin, idx) => {
    options.onProgress?.({
      step: idx,
      total: options.plugins.length + 1,
      type: "plugin",
      description: plugin.name,
    });

    plugin.apply(input);
  });

  options.onProgress?.({
    step: options.plugins.length,
    total: options.plugins.length + 1,
    type: "system",
    description: "Formatting output",
  });

  return await format(
    generate(ast as any),
    options.prettierConfig ?? { parser: "babel" }
  );
};

export * as plugins from "./plugins";
