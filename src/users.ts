import { ERROR_MESSAGES } from "./asset/error-msg";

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

// 
type RoleT = {

};

export function CreateUser(input: any): User {
  if (checkEmail(input.email)) {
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
  } else {
    throw new Error(ERROR_MESSAGES.emailError);
  }

}

const checkEmail = (inputEmail: string): boolean => {
  if (typeof(inputEmail) == "string"){
    return true;
  } else {
    return false;
  }
};


/* export function createUser(input: CreateUserInput): User { ... }
export function addSkill(user: User, skill: string): User { ... }
export function findUserByEmail(users: User[], email: string): User | null { ... } */