// eslint.config.js
import globals from "globals";
import html from "eslint-plugin-html";

export default [
  // Base config for JS + HTML <script>
  {
    files: ["**/*.js", "**/*.html"],
    plugins: { html },
    languageOptions: {
      // Browser globals: alert, window, document, console, etc.
      globals: {
        ...globals.browser,
      },
      ecmaVersion: "latest",
      sourceType: "script", // if using ES modules, set to "module"
    },
    rules: {
      "no-undef": "error",       // flag undefined vars like "object"
      //"no-unused-vars": "warn",  // warn on unused vars
      "no-unused-vars": "off",  // warn on unused vars
    },
  },
];
