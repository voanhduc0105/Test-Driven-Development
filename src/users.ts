export type User = {
  id: number;
  name: string;
  email: string;
  address: {
    city: string | null;
    country: string | null;
  };
  skills: string[];
  avatar: string | null;
}

export function CreateUser(input: any): User {
  const CreatedUser = {
      id: input.id,
      name: input.name,
      email: input.email,
      address: {
        city: input.address.city,
        country: input.address.country
      },
      skills: input.skills,
      avatar: input.avatar
  };
  return CreatedUser;
}


/* export function createUser(input: CreateUserInput): User { ... }
export function addSkill(user: User, skill: string): User { ... }
export function findUserByEmail(users: User[], email: string): User | null { ... } */