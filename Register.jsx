import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button"
import Signup from "./Signup";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [qr, setQr] = useState(""); // optional, for Microsoft Authenticator QR
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    alert(`Name: ${name}\nEmail: ${email}\nPassword: ${password}`);

    try {
      const res = await axios.post("http://localhost:5003/signup", {
        email,
        password
      });

      alert(res.data.message) 
      setQr(res.data.qr); // if you want to show QR code

      
      alert("Registration successful! Scan the QR in Microsoft Authenticator.");
    } catch (err) {
       
      if(err.response)
      {
         alert(err.response.data.message)
      }
      else 
      {
        alert("Server not Reachable")
      }
    }
  };

  return (
    <div style={styles.container}>
      <h2>Register</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>

      {qr && (
        <div>
          <p>Scan QR in Microsoft Authenticator:</p>
          <img src={qr} alt="QR Code" />
           <br /><br />

    <button onClick={() => navigate("/")}>
      Go to Login
    </button>
        </div>
      )}
      
      <Button onClick = {()=>navigate("/")}>Already Login</Button>
      
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "50px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "250px",
    gap: "10px",
  },
};

export default Register;
