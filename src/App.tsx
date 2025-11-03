import { createContext, useContext, useState } from "react";

// 1️⃣ Creating Context
interface UserContextType {
  username: string;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// 2️⃣ Provider to wrap the entire app
export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [username] = useState("Hossein");

  return (
    <UserContext.Provider value={{ username }}>{children}</UserContext.Provider>
  );
};

// 3️⃣ Custom Hook for easy access
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
};

// UserProfile Component
const UserProfile = () => {
  const { username } = useUser(); // Direct access without prop drilling
  return <p>User name: {username}</p>;
};

// UserSection Component
const UserSection = () => {
  return (
    <div className="border p-4 mt-4">
      <h2>User Section</h2>
      <UserProfile />
    </div>
  );
};

// App Component
const App = () => {
  return (
    <UserProvider>
      <div className="p-5">
        <h1>Prop Drilling Example</h1>
        <UserSection />
      </div>
    </UserProvider>
  );
};

export default App;
