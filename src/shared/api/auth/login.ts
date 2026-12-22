import type { ILoginFrom } from "../../types/login.types";
import type { IUser } from "../../types/user.types";



export const loginUser = async (user: ILoginFrom, users: IUser[]) => {
  const matchedUser = users?.find((person: IUser) => {
    return (
      person.email.toLowerCase() === user.email.toLowerCase() &&
      person.password === user.password
    );
  });

  if (!matchedUser) throw new Error("Invalid email or password");

  localStorage.setItem("currentUserId", matchedUser.id);

  return matchedUser;
};
