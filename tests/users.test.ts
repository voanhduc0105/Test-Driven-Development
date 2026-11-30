import { describe, expect, it } from "vitest";
import { CreateUser, User } from "../src/users";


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
}); 


/* export function createUser(input: CreateUserInput): User { ... }
export function addSkill(user: User, skill: string): User { ... }
export function findUserByEmail(users: User[], email: string): User | null { ... } */

// implement toEqual and toMatchObject - checks structure
// do user and post
