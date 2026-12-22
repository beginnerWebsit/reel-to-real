import axios from "axios";
import type { IUser } from "../../types/user.types";

interface IRegisterUserProps {
  name: string;
  email: string;
  password: string;
  completePassword: string;
}

export const registerUser = async (
  user: IRegisterUserProps,
  users: IUser[],
) => {
  const { completePassword, ...payload } = user;
  if (
    !users.some(
      (person) => person.email.toLowerCase() === user.email.toLowerCase(),
    )
  ) {
    axios.post("https://6af57990f6270fa08d682029.mockapi.io/reel-to-real", {
      ...payload,
      cart: [],
    });
    return "You have successfully registered.";
  } else {
    throw new Error("This email is already linked to another account.");
  }
};
