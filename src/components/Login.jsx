import { useState, useContext } from "react";
import { UserContext } from "./UserContext";

const Login = () => {
  const [name, setName] = useState("");
  const { login } = useContext(UserContext);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={() => login(name)}>Login</button>
    </div>
  );
};

export default Login;