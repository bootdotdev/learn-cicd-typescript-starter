import { describe, expect, test } from "vitest";
import { getAPIKey } from "../api/auth";

describe("getAPIKey", () => {
  test("returns null if no authorization header is present", () => {
    const headers = {};
    expect(getAPIKey(headers)).toBeNull();
  });

  test("returns null if authorization header is malformed (no space)", () => {
    const headers = { authorization: "ApiKey12345" };
    expect(getAPIKey(headers)).toBeNull();
  });

  test("returns null if prefix is not ApiKey", () => {
    const headers = { authorization: "Bearer my-secret-key" };
    expect(getAPIKey(headers)).toBeNull();
  });

  test("returns the API key when header is valid", () => {
    const headers = { authorization: "ApiKey my-secret-key" };
    expect(getAPIKey(headers)).toBe("my-secret-key");
  });
});
