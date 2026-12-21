// SystemJS 0.19, its CSS plugin (the imports that end in "!") and TypeScript 1.8, which compiles the samples' ES modules
// in the browser. The site serves them from npm packages (Program.cs).
System.config({
  baseURL: "/",
  defaultJSExtensions: true,
  transpiler: "typescript",

  meta: {
    "*.css": {
      "loader": "css"
    },
    "Scripts/typescript/typescript.js": {
      "format": "global",
      "exports": "ts"
    }
  },

  map: {
    "css": "Scripts/systemjs-plugin-css/css.js",
    "typescript": "Scripts/typescript/typescript.js"
  }
});

// The product's modules depend on "jquery" and "jquery-ui": they get the page's jQuery, with jQuery UI, instead of
// second copies that would replace it.
System.set(System.normalizeSync("jquery"), System.newModule({ __useDefault: true, "default": jQuery }));
System.set(System.normalizeSync("jquery-ui"), System.newModule({ __useDefault: true, "default": jQuery }));
