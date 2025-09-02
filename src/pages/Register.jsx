import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

 const handleregister = async (e) => {
  e.preventDefault();

  try {
    const {data} = await API.post("/auth/register", {username , email, password });
    console.log(data.token);
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.user.username);
      toast.success("Register successfully");
      navigate("/login");
    }
  } catch (error) {
    console.log(error);
    alert("Register failed: " + (error.response?.data?.message || err.message));
  }
};

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow mt-8">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <form onSubmit={handleregister} className="space-y-4">
       <input 
          type="text" 
          placeholder="username" 
          onChange={(e) => setUsername(e.target.value)} 
          className="w-full p-2 border rounded"
        />
        <input 
          type="email" 
          placeholder="Email" 
          onChange={(e) => setEmail(e.target.value)} 
          className="w-full p-2 border rounded"
        />
        <input 
          type="password" 
          placeholder="Password" 
          onChange={(e) => setPassword(e.target.value)} 
          className="w-full p-2 border rounded"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">register</button>
      </form>
    </div>
  );
}

export default Register;
