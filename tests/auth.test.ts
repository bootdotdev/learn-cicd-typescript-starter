import { describe, expect, test } from "vitest";
import { getAPIKey } from "../src/api/auth.ts";

describe("getAPIKey", () => {
  test("should return the API key when the header is valid", () => {
    const headers = {
      authorization: "ApiKey abc123"
    };

    const result = getAPIKey(headers);

    expect(result).toBe("abc12345");
  });
});