import daStyle from "eslint-config-dicodingacademy";
import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default [daStyle, { files: ["**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser } }, { files: ["**/*.js"], languageOptions: { sourceType: "script" } }];
