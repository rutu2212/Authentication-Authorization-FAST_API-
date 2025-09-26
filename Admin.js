import React from "react";

export default function Admin() {
  const getAdmin = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://127.0.0.1:8000/admin", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    alert(data.msg || data.detail);
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <button onClick={getAdmin}>Access Admin Route</button>
    </div>
  );
}
