import React, { useState, type ReactNode } from "react";
import { UserContext } from "./UserContext";

// 2️⃣ Provider to wrap the entire app
interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider = ({ children }: UserProviderProps) => {
  const [username] = useState("Mehdi");

  return (
    <UserContext.Provider value={{ username }}>{children}</UserContext.Provider>
  );
};
