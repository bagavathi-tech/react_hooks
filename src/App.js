import { useContext } from "react";
import UserProvider, { UserContext } from "./components/UserContext";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

const MainApp = () => {
  const { user } = useContext(UserContext);

  return user ? <Dashboard /> : <Login />;
};

function App() {
  return (
    <UserProvider>
      <MainApp />
    </UserProvider>
  );
}

export default App;