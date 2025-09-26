import React from "react";

export default function Profile() {
  const getProfile = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://127.0.0.1:8000/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    alert(`Username: ${data.username}\nFull Name: ${data.full_name}`);
  };

  return (
    <div>
      <h2>Profile</h2>
      <button onClick={getProfile}>Get Profile</button>
    </div>
  );
}
