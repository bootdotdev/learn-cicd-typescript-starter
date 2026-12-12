import { describe , expect , test } from "vitest";
import { IncomingHttpHeaders } from "http";
import { getAPIKey } from "../api/auth.js";

describe("getAPIKey",()=>{
    test("returns the key when the header is a valid ApiKey header",()=>{
        const header:IncomingHttpHeaders = {authorization:"ApiKey abc123"};
        expect(getAPIKey(header)).toBe("abc123");
    });

    test("returns null when the authorization header is missing",()=>{
        expect(getAPIKey({})).toBeNull();
    });

    test("returns null when the authorization header is an empty string",()=>{
        expect(getAPIKey({authorization:""})).toBeNull();
    });

    test("returns null when the scheme is in the wrong case",()=>{
        expect(getAPIKey({authorization:"apikey abc123"})).toBeNull();
    });

    test("returns null when the key is missing after the scheme",()=>{
        expect(getAPIKey({authorization:"ApiKey"})).toBeNull();
    });

    test("returns only the first token after the scheme", () => {
        expect(getAPIKey({ authorization: "ApiKey abc123 extra" })).toBe("abc123");
    });
});
