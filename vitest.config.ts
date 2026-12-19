import { configDefaults, defineConfig } from "vitest/config";

// Sans cette configuration, vitest ramasse AUSSI les tests compiles dans
// dist/ des que `npm run build` a tourne : il execute alors deux copies
// du meme fichier, la source et une version compilee qui peut dater. Une
// regression dans src/ peut ainsi se retrouver noyee a cote d'un ancien
// dist/ qui, lui, passe encore — exactement le genre de CI qui rassure
// sans rien verifier.
//
// En CI le probleme ne se pose pas (le workflow ne construit pas avant de
// tester), mais il se pose en local, la ou on lit les resultats avant de
// pousser. configDefaults.exclude conserve les exclusions d'origine
// (node_modules, etc.) au lieu de les ecraser.
export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, "dist/**"],
  },
});
