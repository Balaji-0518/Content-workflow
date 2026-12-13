import { useEffect, useState } from "react";
import axios from "axios";

export default function EditorDashboard() {
  const [contents, setContents] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchContents();
  }, []);

  const fetchContents = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/content",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setContents(res.data);
    } catch (err) {
      alert("Failed to fetch content");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/content/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      fetchContents();
    } catch (err) {
      alert(err.response?.data?.message || "Action failed");
    }
  };

  return (
    <div>
      <h2>Editor Dashboard</h2>

      {contents.map((c) => (
        <div key={c._id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <h4>{c.title}</h4>
          <p>Status: {c.status}</p>

          {c.status === "DRAFT" && (
            <>
              <button onClick={() => updateStatus(c._id, "PUBLISHED")}>
                Publish
              </button>
              <button onClick={() => updateStatus(c._id, "REJECTED")}>
                Reject
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
