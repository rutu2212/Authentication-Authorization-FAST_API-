import React, { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const form = new URLSearchParams();
    form.append("username", username);
    form.append("password", password);

    const res = await fetch("http://127.0.0.1:8000/token", { method: "POST", body: form });
    const data = await res.json();
    if (data.access_token) {
      localStorage.setItem("token", data.access_token);
      alert("Login successful!");
    } else {
      alert(data.detail);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input type="text" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} /><br />
      <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} /><br />
      <button onClick={login}>Login</button>
    </div>
  );
}
