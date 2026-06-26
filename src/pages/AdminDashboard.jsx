import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";

export default function AdminDashboard() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "issues"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setIssues(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await updateDoc(doc(db, "issues", id), {
        status,
      });

      alert("Status Updated!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>🏛 Admin Dashboard</h1>

      {issues.map((issue) => (
        <div
          key={issue.id}
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "10px",
          }}
        >
          {issue.imageUrl && (
            <img
              src={issue.imageUrl}
              alt="Issue"
              width="250"
              style={{ borderRadius: "10px" }}
            />
          )}

          <h3>{issue.category}</h3>

          <p>{issue.description}</p>

          <p>
            <b>Priority:</b> {issue.priority}
          </p>

          <p>
            <b>Department:</b> {issue.department}
          </p>

          <p>
            <b>Current Status:</b> {issue.status}
          </p>

          <select
            defaultValue={issue.status}
            onChange={(e) =>
              updateStatus(issue.id, e.target.value)
            }
          >
            <option>Reported</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </div>
      ))}
    </div>
  );
}