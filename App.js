// App.js
import React, { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");

  const endpoint = isLogin
    ? "http://127.0.0.1:8000/login"
    : "http://127.0.0.1:8000/signup";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isLogin
            ? { username, password }
            : { username, full_name: fullName, password }
        ),
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.detail || "Error");

      if (isLogin) {
        setMessage("Login successful! Token: " + data.access_token);
      } else {
        setMessage("Signup successful!");
        setIsLogin(true); // Switch to login page after signup
      }
    } catch (err) {
      setMessage("Failed: " + err.message);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h2>{isLogin ? "Login" : "Signup"}</h2>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            style={{ width: "100%", padding: "10px", margin: "5px 0" }}
          />
        )}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", margin: "5px 0" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", margin: "5px 0" }}
        />
        <button type="submit" style={{ padding: "10px 20px", marginTop: "10px" }}>
          {isLogin ? "Login" : "Signup"}
        </button>
      </form>
      <p style={{ marginTop: "10px", cursor: "pointer", color: "blue" }} onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Don't have an account? Signup" : "Already have an account? Login"}
      </p>
      <p>{message}</p>
    </div>
  );
}

export default App;
