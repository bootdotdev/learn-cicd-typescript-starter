import { Request, Response } from "express";
import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";
import { respondWithError, respondWithJSON } from "./json.js";
import { createUser, getUser } from "../db/queries/users.js";
import { User } from "../db/schema.js";

export async function handlerUsersCreate(req: Request, res: Response) {
  try {
    const { name } = req.body;
    const apiKey = generateRandomSHA256Hash();
    const userId = uuidv4();

    await createUser({
      id: userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      name,
      apiKey,
    });
    const user = await getUser(apiKey);
    if (user) {
      respondWithJSON(res, 201, user);
    } else {
      respondWithError(res, 500, "Couldn't retrieve user");
    }
  } catch (err) {
    respondWithError(res, 500, "Couldn't create user", err);
  }
}

export async function handlerUsersGet(req: Request, res: Response, user: User) {
  respondWithJSON(res, 200, user);
}

function generateRandomSHA256Hash(): string {
  // randomBytes et non pseudoRandomBytes : cette valeur devient la cle
  // d'API de l'utilisateur, donc son moyen d'authentification. Un
  // generateur seulement pseudo-aleatoire produit une suite previsible
  // pour qui en observe assez de sorties, ce qui reviendrait a laisser
  // deviner les cles des autres comptes. randomBytes puise dans la
  // source d'entropie du systeme et bloque plutot que de rendre une
  // valeur faible.
  return crypto
    .createHash("sha256")
    .update(crypto.randomBytes(32))
    .digest("hex");
}
