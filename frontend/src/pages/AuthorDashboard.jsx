import { useEffect, useState } from "react";
import axios from "axios";

export default function AuthorDashboard() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [contents, setContents] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchMyContents();
  }, []);

  const fetchMyContents = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/content/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setContents(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch content");
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/content",
        { title, body },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      alert("Content created");
      setTitle("");
      setBody("");
      fetchMyContents();
    } catch (err) {
      alert("Error creating content");
    }
  };

  return (
    <div>
      <h2>Author Dashboard</h2>

      <h3>Create Content</h3>
      <form onSubmit={handleCreate}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <br /><br />

        <textarea
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Create</button>
      </form>

      <hr />

      <h3>My Contents</h3>

      {contents.map((c) => (
        <div key={c._id} style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
          <h4>{c.title}</h4>
          <p>Status: {c.status}</p>
        </div>
      ))}
    </div>
  );
}
