import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function Otp() {
  const allowed = localStorage.getItem("otpAllowed");
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const navigate=useNavigate();

  if (!allowed) return <Navigate to="/" />;

  useEffect(() => {
    setEmail(localStorage.getItem("email"));
  }, []);

  const verifyOtp = async () => {
    try {
      await axios.post("http://localhost:5005/verify-otp", {
        otp,
        email   // ✅ send email properly
      });

      alert("OTP verified");
      navigate("/DashBoard");
      localStorage.removeItem("otpAllowed");
    } catch {
      alert("Wrong OTP");
    }
  };

  return (
    <div>
      <p>Email: {email}</p>

      <input
        placeholder="Enter OTP"
        onChange={e => setOtp(e.target.value)}
      />

      <button onClick={verifyOtp}>Verify</button>
    </div>
  );
}

export default Otp;
