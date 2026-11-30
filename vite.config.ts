import {stockPriceHandler} from './server/stock-price.mjs';
import {linkPreviewHandler} from './server/link-preview.mjs';
import mdx from '@mdx-js/rollup';
import {tastyVariablePlugins} from './src/tasty/mdx-variables';
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";

export default defineConfig(({ mode }) => {
  const home = mode === "home";
  const playground = mode === "playground";
  const input: string | Record<string, string> = playground
    ? "playground/index.html"
    : home
      ? { home: "index.html", docs: "docs/index.html", mdx: "mdx/index.html", showcase: "showcase/index.html", poster: "poster/index.html" }
      : { home: "index.html", docs: "docs/index.html", playground: "playground/index.html", mdx: "mdx/index.html", showcase: "showcase/index.html", poster: "poster/index.html" };
  // Raw MDX examples are editor source, not modules to compile at build time.
  const mdxPlugin=mdx({include:/\.mdx$/,...tastyVariablePlugins});
  const transformMdx=mdxPlugin.transform;
  mdxPlugin.transform=async function(code,id){
    if(id.includes('?raw'))return;
    return transformMdx.call(this,code,id);
  };
  return {
    plugins: [{name:'link-previews',configureServer(server){server.middlewares.use('/api/link-preview',linkPreviewHandler);server.middlewares.use('/api/stock-price',stockPriceHandler);},configurePreviewServer(server){server.middlewares.use('/api/link-preview',linkPreviewHandler);server.middlewares.use('/api/stock-price',stockPriceHandler);}},mdxPlugin, react(), ...(home ? [{ name: "writer-moved", generateBundle() { this.emitFile({ type: "asset" as const, fileName: "write/index.html", source: readFileSync("write/moved.html", "utf8") }); } } satisfies Plugin] : [])],
    root: playground ? "playground" : ".",
    envDir: process.cwd(),
    base: home ? "/tasty-text/" : "/",
    build: {
      // Media URLs remain auditable files; data: URLs are intentionally rejected by Tasty Text.
      assetsInlineLimit: 0,
      outDir: playground ? "../playground-dist" : home ? "home-dist" : "demo-dist",
      emptyOutDir: true,
      rollupOptions: {
        input,
      },
    },
  };
});
