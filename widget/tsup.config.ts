import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/widget.ts"],             // main SDK entrypoint
  format: ["esm", "cjs", "iife"],       // for bundlers + browsers
  globalName: "NaijaTaxWidget",         // global variable name for <script> usage
  dts: true,                            // generate .d.ts types
  sourcemap: true,
  clean: true,
  splitting: false,
  minify: true,
  target: "es2018",
  outDir: "build",
  tsconfig: "tsconfig.tsup.json",

  outExtension({ format }) {
    if (format === "esm") return { js: ".esm.js" };
    if (format === "cjs") return { js: ".cjs.js" };
    if (format === "iife") return { js: ".min.js" };
    return { js: ".js" };
  },

  // adds banner/footer for browser global visibility
  banner: {
    js: `
/*!
 * NaijaTaxWidget SDK v0.0.0
 * (c) ${new Date().getFullYear()} NaijaTax
 * Released under the MIT License.
 */
`,
  },

  // ensures IIFE bundle exports correctly as global + UMD-like compatibility
  esbuildOptions(options, context) {
    if (context.format === "iife") {
      options.globalName = "NaijaTaxWidget";
      options.banner = options.banner || {};
      options.footer = options.footer || {};
      options.footer.js = `
if (typeof window !== 'undefined') {
  window.NaijaTaxWidget = NaijaTaxWidget;
}
`;
    }
  },
});
