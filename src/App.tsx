import { UserSection } from "./components/UserSection";
import { UserProvider } from "./context/UserProvider";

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
