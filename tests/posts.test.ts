import { describe, expect, it } from "vitest";
import { CreatePost, Post } from "../src/posts";

describe("post functions", () => {
    const input = {id: 1, title: "My last post", body: "Goodbye world", authorId: 1, tags: ["healing", "dying"], createdAt: "121212"};
    it("return a post with the right shape", () => {
        const newPost = CreatePost(input);
        expect(newPost).toMatchObject({
            id: 1,
            title: "My last post",
            body: "Goodbye world",
            authorId: 1,
            tags: ["healing", "dying"],
            createdAt: "121212",
        });
    });

    it("create a post with all fields", () => {
        const expected: Post = {
            tags: ["healing", "dying"],
            body: "Goodbye world",
            id: 1,
            title: "My last post",
            authorId: 1,
            createdAt: "121212"
            // appearantly properties order doesnt matter
        };
        expect(CreatePost(input)).toEqual(expected);
    });
});