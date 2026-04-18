import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    const { email, password } = form;

    //  validation
    if (!email || !password) {
      return alert("All fields required");
    }

    try {
      //  check user
      const res = await API.get(`/users?email=${email}`);

      if (res.data.length === 0) {
        return alert("User not found");
      }

      const user = res.data[0];

      //  check password
      if (user.password !== btoa(password)) {
        return alert("Wrong password");
      }

      //  success
      alert("Login Success 🎉");

      //  save user
      localStorage.setItem("user", JSON.stringify(user));

      //  redirect
      navigate("/dashboard");

    } catch (error) {
      console.log(error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <div className="container">
  <div className="box">
    <h1>Login</h1>

    <input name="email" placeholder="Email" onChange={handleChange} />
    <input name="password" type="password" placeholder="Password" onChange={handleChange} />

    <button onClick={handleLogin}>Login</button>

    <div className="link">
      <Link to="/register">New user? Register</Link>
    </div>
  </div>
</div>
  );
}

export default Login;