import React, { useState } from "react";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    const res = await fetch("http://127.0.0.1:8000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, full_name: fullName, password }),
    });
    const data = await res.json();
    alert(data.msg || data.detail);
  };

  return (
    <div>
      <h2>Signup</h2>
      <input type="text" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} /><br />
      <input type="text" placeholder="Full Name" value={fullName} onChange={(e)=>setFullName(e.target.value)} /><br />
      <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} /><br />
      <button onClick={signup}>Signup</button>
    </div>
  );
}
