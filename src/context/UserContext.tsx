import { createContext } from "react";

// 1️⃣ Creating Context
interface UserContextType {
  username: string;
}

export const UserContext = createContext<UserContextType | undefined>(
  undefined
);
