import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault(); 
  try {
    const { data } = await API.post("/auth/login", { email, password });
    console.log(data.isuserexist.username);
    localStorage.setItem("token", data.token);
    localStorage.setItem("username" , data.isuserexist.username);
    toast.success("Login successfully");
    navigate("/");
  } catch (err) {
    if (err.response) {
      toast.error(err.response.data.message); 
      console.log(err.response.data.message);
    } else {
      toast.error("Something went wrong!");
      console.log(err);
    }
  }
};


  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow mt-8">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          className="w-full p-2 border rounded"
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          className="w-full p-2 border rounded"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  );
}

export default Login;
