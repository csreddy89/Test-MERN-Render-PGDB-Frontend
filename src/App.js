import { useEffect, useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [visitors, setVisitors] = useState([]);
  const [message, setMessage] = useState("Loading...");

  const backendURL = "https://test-mern-render-pgdb-backend.onrender.com"; // 🔹 Replace with your backend Render URL

  // Fetch message from backend
  useEffect(() => {
    fetch(`${backendURL}/api/hello`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Error connecting to backend"));
  }, []);

  // Fetch all visitors
  const fetchVisitors = () => {
    fetch(`${backendURL}/api/list`)
      .then((res) => res.json())
      .then((data) => setVisitors(data))
      .catch((err) => console.error("Fetch failed:", err));
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    fetch(`${backendURL}/api/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
      .then((res) => res.json())
      .then(() => {
        setName("");
        fetchVisitors(); // refresh list
      })
      .catch((err) => console.error("Insert failed:", err));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px", fontFamily: "sans-serif" }}>
      <h1>{message}</h1>
      <p>Server + Database Connected ✅</p>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </form>

      <button
        onClick={fetchVisitors}
        style={{
          marginTop: "20px",
          padding: "8px 16px",
          border: "1px solid #007bff",
          background: "white",
          color: "#007bff",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Refresh List
      </button>

      <ul style={{ listStyle: "none", marginTop: "20px" }}>
        {visitors.map((v) => (
          <li key={v.id}>
            👤 {v.name} — <em>{new Date(v.created_at).toLocaleString()}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
