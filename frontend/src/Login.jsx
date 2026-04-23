import { useState } from "react";
import API from "./api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {
      const res = await API.post("/api/login", form);

      localStorage.setItem("token", res.data.token);

      alert("Login successful");

      navigate("/dashboard"); // 🔥 redirect

    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

 return (
  <div className="container">
    <div className="card">
      <h2>Login</h2>

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Login</button>
    </div>
  </div>
);
}

export default Login;