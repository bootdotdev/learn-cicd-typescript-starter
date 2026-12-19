import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import pluginSecurity from "eslint-plugin-security";

// Configuration equivalente a celle que produit `npm init @eslint/config`
// pour les reponses demandees par la lecon : JavaScript + TypeScript,
// modules ES, pas de framework, execution sous Node, configuration en JS.
// L'assistant etant interactif, elle est ecrite directement ici.
//
// Le format est le "flat config" d'ESLint 9+ : un tableau d'objets
// appliques dans l'ordre, chacun pouvant restreindre sa portee par
// `files`. Il remplace l'ancien .eslintrc et sa cascade implicite.
export default defineConfig([
  // Regles de base d'ESLint : les problemes de JavaScript valables quel
  // que soit le langage de surface.
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js },
    extends: ["js/recommended"],
  },

  // Declare les globales de Node (process, console, __dirname...). Sans
  // cela, no-undef les signalerait comme des variables inconnues.
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    languageOptions: { globals: globals.node },
  },

  // Regles specifiques a TypeScript. C'est ce bloc qui apporte
  // @typescript-eslint/no-unused-vars, celle que la lecon fait
  // declencher avec une fonction jamais appelee.
  tseslint.configs.recommended,

  // Analyse de securite statique. Passer par un greffon d'ESLint plutot
  // que par un outil separe evite une etape de CI de plus : `npm run
  // lint` verifie desormais le style et la securite d'un seul appel.
  // Ces regles ne produisent que des avertissements, car elles signalent
  // regulierement des faux positifs.
  pluginSecurity.configs.recommended,
]);
