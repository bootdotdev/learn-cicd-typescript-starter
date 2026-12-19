import { describe, expect, test } from "vitest";
import type { IncomingHttpHeaders } from "http";

import { getAPIKey } from "../api/auth.js";

// getAPIKey lit l'en-tete Authorization et en extrait la cle. Le format
// attendu est "ApiKey <cle>" : deux morceaux separes par une espace, le
// premier devant valoir exactement "ApiKey". Toute autre forme doit
// renvoyer null plutot que de deviner, car accepter un en-tete mal forme
// reviendrait a laisser passer une authentification approximative.
describe("getAPIKey", () => {
  // Cas nominal : c'est le seul chemin qui doit produire une cle.
  test("renvoie la cle quand l'en-tete est bien forme", () => {
    const headers: IncomingHttpHeaders = { authorization: "ApiKey abc123" };
    expect(getAPIKey(headers)).toBe("abc123");
  });

  // Aucun en-tete du tout : le cas le plus courant, une requete anonyme.
  test("renvoie null quand l'en-tete est absent", () => {
    const headers: IncomingHttpHeaders = {};
    expect(getAPIKey(headers)).toBeNull();
  });

  // Une chaine vide est falsy : elle est rejetee des le premier test de
  // la fonction, avant meme le decoupage.
  test("renvoie null quand l'en-tete est vide", () => {
    const headers: IncomingHttpHeaders = { authorization: "" };
    expect(getAPIKey(headers)).toBeNull();
  });

  // Mauvais schema : "Bearer" est syntaxiquement valide mais ce n'est pas
  // celui que cette API attend.
  test("renvoie null quand le schema n'est pas ApiKey", () => {
    const headers: IncomingHttpHeaders = { authorization: "Bearer abc123" };
    expect(getAPIKey(headers)).toBeNull();
  });

  // La comparaison est sensible a la casse. Ce test verrouille ce
  // comportement : si quelqu'un passait un jour a une comparaison
  // insensible a la casse, il saurait qu'il change un contrat, pas un
  // detail.
  test("renvoie null quand le schema a la mauvaise casse", () => {
    const headers: IncomingHttpHeaders = { authorization: "apikey abc123" };
    expect(getAPIKey(headers)).toBeNull();
  });

  // Un seul morceau : le decoupage donne un tableau de longueur 1, la
  // garde sur la longueur l'intercepte.
  test("renvoie null quand la cle manque", () => {
    const headers: IncomingHttpHeaders = { authorization: "ApiKey" };
    expect(getAPIKey(headers)).toBeNull();
  });

  // "ApiKey " produit ["ApiKey", ""] : la longueur est bien de 2, la
  // fonction renvoie donc la chaine vide et non null. Ce test documente
  // cette particularite plutot que de pretendre qu'elle n'existe pas.
  test("renvoie une chaine vide quand la cle est absente apres l'espace", () => {
    const headers: IncomingHttpHeaders = { authorization: "ApiKey " };
    expect(getAPIKey(headers)).toBe("");
  });

  // Seul le deuxieme morceau est retenu : ce qui suit est ignore.
  test("ignore ce qui suit la cle", () => {
    const headers: IncomingHttpHeaders = {
      authorization: "ApiKey abc123 en-trop",
    };
    expect(getAPIKey(headers)).toBe("abc123");
  });
});
