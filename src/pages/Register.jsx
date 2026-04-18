import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Register.css";
import { Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 
  const handleSubmit = async () => {
    const { fullName, email, password, confirmPassword } = form;

    if (!fullName || !email || !password || !confirmPassword) {
      return alert("All fields required");
    }

    if (!email.includes("@")) {
      return alert("Invalid email");
    }

    if (password.length < 8) {
      return alert("Password minimum 8 characters");
    }

    if (password !== confirmPassword) {
      return alert("Passwords not match");
    }

    const res = await API.get(`/users?email=${email}`);

    if (res.data.length > 0) {
      return alert("Email already exists");
    }

    const hashedPassword = btoa(password);

    await API.post("/users", {
      fullName,
      email,
      password: hashedPassword,
      createdAt: new Date()
    });

    alert("Registered Successfully 🎉");
    navigate("/");
  };

  return (
    <div className="container">
    <div className="box">
    <h2>Register</h2>

    <input name="fullName" placeholder="Full Name" onChange={handleChange} />
    <input name="email" placeholder="Email" onChange={handleChange} />
    <input name="password" type="password" placeholder="Password" onChange={handleChange} />
    <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />

    <button onClick={handleSubmit}>Register</button>

    <div className="link">
      <Link to="/">Already have account? Login</Link>
    </div>
  </div>
</div>
  );
}

export default Register;