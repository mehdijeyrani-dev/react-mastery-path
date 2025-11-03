import { useContext } from "react";
import { UserContext } from "../context/UserContext";

// 3️⃣ Custom Hook for easy access
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
};
