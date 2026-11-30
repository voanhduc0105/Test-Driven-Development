import { describe, it, expect } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/asset/error-msg";

describe("tests for sayHello function with different values", ()=>{
    it("Should return 'Hello BOB' when called with 'bob' as an argument", () => {
        const r = sayHello("bob")
        expect(r).toBe("Hello BOB");
    });
    it.each([
        [12, "a number" ],
        [true, "a boolean"],
        [null, "null" ],
        [undefined, "undefined"],
        [{ name: "Bob" }, "an object"],
        [[1, 2, 3], "an array" ],
        ])(
            "throws when passed %s (%s)",
            (input: unknown, description: string) => {
            expect(() => sayHello(input as string)).toThrow(ERROR_MESSAGES.stringError);
        }
    );

    
});