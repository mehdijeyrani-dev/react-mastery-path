import { useState } from "react";

// UserProfile Component
const UserProfile = ({ username }: { username: string }) => {
  return <p>User name: {username}</p>;
};

// UserSection Component
const UserSection = ({ username }: { username: string }) => {
  return (
    <div className="border p-4 mt-4">
      <h2>User Section</h2>
      <UserProfile username={username} />
    </div>
  );
};

// App Component
const App = () => {
  const [username] = useState("Mehdi");

  return (
    <div className="p-5">
      <h1>Prop Drilling Example</h1>
      <UserSection username={username} />
    </div>
  );
};

export default App;
