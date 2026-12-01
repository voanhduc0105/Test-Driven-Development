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
}); 


/* export function createUser(input: CreateUserInput): User { ... }
export function addSkill(user: User, skill: string): User { ... }
export function findUserByEmail(users: User[], email: string): User | null { ... } */

// implement toEqual and toMatchObject - checks structure
// do user and post
