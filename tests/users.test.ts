import { describe, expect, it } from "vitest";
import { CreateUser, User } from "../src/users";
import { ERROR_MESSAGES } from "../src/asset/error-msg";


describe("user functions", () => {
    const input = {id: 1, name: "Alan", email: "email@example.com", address: { city: "Paris", country: "France" }, skills: ["C++", "Python"], avatar: "dkfjadsjdsad.png"};
    it("Should return a user with the right shape", ()=>{
        const newUser = CreateUser(input)
        expect(newUser).toMatchObject({
            id: 1, 
            name: "Alan", 
            email: "email@example.com", 
            address: { city: "Paris", country: "France" }, 
            skills: ["C++", "Python"], 
            avatar: "dkfjadsjdsad.png"
        });
    });

    it("Should create a user with all fields", () => {
        const expected: User = {
        id: 1,
        name: "Alan",
        email: "email@example.com",
        address: { city: "Paris", country: "France" },
        skills: ["C++", "Python"],
        avatar: "dkfjadsjdsad.png",
        };
        expect(CreateUser(input)).toEqual(expected);
    });

    it("Should throw an error when the email is undefined", () => {
        const newUser = {
            id: 1, 
            name: "Alan", 
            email: undefined, 
            address: { city: "Paris", country: "France" }, 
            skills: ["C++", "Python"], 
            avatar: "dkfjadsjdsad.png"
        };
        expect(() => CreateUser(newUser)).toThrow(ERROR_MESSAGES.emailError)
    });

    it("Shoud have all the keys", () => {
        const newUser = CreateUser(input);
        expect(newUser).toHaveProperty("id");
        expect(newUser).toHaveProperty("name");
        expect(newUser).toHaveProperty("address");
        expect(newUser).toHaveProperty("skills");
        expect(newUser).toHaveProperty("avatar");
    });

    it("Skills should have length of 2", () => {
        const newUser = CreateUser(input);
        expect(newUser.skills).toHaveLength(2);
    });

    it("Should not be a null, and the ID should be greater than 0", () => {
        const newUser = CreateUser(input);
        expect(newUser).toBeDefined();
        expect(newUser).not.toBeNull();
        expect(newUser).not.toBeUndefined();
        expect(newUser.id).toBeGreaterThan(0);
    });

    it("Skills should include all of the skills in it", () => {
        const newUser = CreateUser(input);
        expect(newUser.skills).toContain("C++");
        expect(newUser.skills).toContain("Python");
    });

    it("Should be the type of", () => {
        const newUser = CreateUser(input);
        expect(newUser.id).toBeTypeOf("number");
        expect(newUser.name).toBeTypeOf("string");
        expect(newUser.email).toBeTypeOf("string");
        expect(newUser.address).toBeTypeOf("object");
        expect(newUser.avatar).toBeTypeOf("string");
    })

}); 


/* export function createUser(input: CreateUserInput): User { ... }
export function addSkill(user: User, skill: string): User { ... }
export function findUserByEmail(users: User[], email: string): User | null { ... } */

// implement toEqual and toMatchObject - checks structure
// do user and post
