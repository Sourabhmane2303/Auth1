import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {Button} from "react-bootstrap";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();   // 🔥 important

    axios.post("http://localhost:5004/login", {
      email: email,
      password: password,
    })
    .then(res => {
    
      localStorage.setItem("otpAllowed", "true");
      localStorage.setItem("email", email);

      alert("Login success");

      
      navigate("/otp", { replace: true });
    })
    .catch(err => {
      alert(err.message);
    });
  };

  return (
    <div
    style={{
      minHeight: "100vh",
      backgroundColor: "#f5f5f5",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}
  >
    <form
      onSubmit={handleLogin}
      style={{
        width: "300px",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        backgroundColor: "#fff"
      }}
    >
      <h2 style={{ textAlign: "center" }}>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "14px"
        }}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "14px"
        }}
      />

      <Button
        type="submit"
        variant="outline-primary"
        style={{
          padding: "10px",
          fontWeight: "bold"
        }}
      >
        Login
      </Button>
    </form>
  </div>
  );
};

export default Signup;
