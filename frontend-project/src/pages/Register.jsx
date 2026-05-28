import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/auth/register",
        formData
      );

      alert("Registered successfully")

      navigate("/");

    } catch (error) {

      alert(error.response?.data?.message ||"Registration failed"
      );
    }
  };

  return (

    <div>

      <h1>Register</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="username"
          value={formData.username}
          placeholder="Username"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          value={formData.email}
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
           value={formData.password}

          placeholder="Password"
          onChange={handleChange}
        />

        <br /><br />
<select 
        name="role"
        value={formData.role}
        onChange={handleChange}
        required
        >
            <option value="">Select Role</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
        </select>

        <br /><br />

        <button type="submit">
          Register
        </button>

      </form>

      <br />

      <Link to="/">
        Login
      </Link>

    </div>
  );
}