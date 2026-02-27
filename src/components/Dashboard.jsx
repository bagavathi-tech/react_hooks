import { useContext, useEffect } from "react";
import { UserContext } from "./UserContext";

const Dashboard = () => {
  const { user, logout } = useContext(UserContext);

  // Runs whenever user changes
  useEffect(() => {
    if (user) {
      console.log("User logged in:", user);
    } else {
      console.log("User logged out");
    }
  }, [user]); // 👈 dependency here

  if (!user) return <h2>Please Login First</h2>;

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Welcome, {user} 🎉</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;