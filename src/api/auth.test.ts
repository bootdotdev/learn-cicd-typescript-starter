import { describe, expect, test } from "vitest";
import { getAPIKey } from "./auth.js";
import { IncomingHttpHeaders } from "http";

describe("getAPIKey", () => {
  test("returns the ApiKey value from valid headers", () => {
    const apiKey = "8f9a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a";
    const headers: IncomingHttpHeaders = { authorization: `ApiKey ${apiKey}` };
    const returnedAPIKey = getAPIKey(headers);
    expect(returnedAPIKey).toBe(apiKey);
  });
  test("returns null from invalid headers", () => {
    const headers = {};
    const returnedAPIKey = getAPIKey(headers);
    expect(returnedAPIKey).toBe(null);
  });
});
