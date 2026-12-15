import { describe, expect, test } from "vitest";
import { getAPIKey } from "../api/auth.js";

describe("getAPIKey", () => {
  test("returns the key from a valid ApiKey header", () => {
    expect(getAPIKey({ authorization: "ApiKey abc123" })).toBe("abc123");
  });

  test("returns null when the authorization header is missing", () => {
    expect(getAPIKey({})).toBeNull();
  });

  test("returns null when the scheme is not ApiKey", () => {
    expect(getAPIKey({ authorization: "Bearer abc123" })).toBeNull();
  });

  test("returns null when the key is missing", () => {
    expect(getAPIKey({ authorization: "ApiKey" })).toBeNull();
  });
});
