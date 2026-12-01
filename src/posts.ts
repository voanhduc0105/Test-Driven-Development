export type Post = {
  id: number;
  title: string;
  body: string;
  authorId: number;
  tags: string[];
  createdAt: string;
}

export function CreatePost(input: any): Post {
  const createdPost = {
    id: input.id,
    title: input.title,
    body: input.body,
    authorId: input.authorId,
    tags: input.tags,
    createdAt: input.createdAt,
  };
  return createdPost;
}
