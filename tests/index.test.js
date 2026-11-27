import { describe, it, expect } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/asset/error-msg";

describe("tests for sayHello function with different values", ()=>{
    it("Should return 'Hello BOB' when called with 'bob' as an argument", () => {
        const r = sayHello("bob")
        expect(r).toBe("Hello BOB");
    });
    it("should throw when given a boolean", () => {
        expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringErr);
    });
});