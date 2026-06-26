import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db, auth } from "../firebase";

export default function MyIssues() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMyIssues() {
      try {
        if (!auth.currentUser) return;

        const q = query(
          collection(db, "issues"),
          where("userId", "==", auth.currentUser.uid)
        );

        const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        data.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        );

        setIssues(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadMyIssues();
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <h1>👤 My Reported Issues</h1>

      {issues.length === 0 ? (
        <h3>No issues found.</h3>
      ) : (
        issues.map((issue) => (
          <div
            key={issue.id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              borderRadius: "12px",
              marginBottom: "20px",
            }}
          >
            <h2>{issue.category}</h2>

            <p>
              <strong>Description:</strong>
              <br />
              {issue.description}
            </p>

            <p>
              <strong>Severity:</strong> {issue.severity}
            </p>

            <p>
              <strong>Department:</strong> {issue.department}
            </p>

            <p>
              <strong>Priority:</strong> {issue.priority}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                style={{
                  color:
                    issue.status === "Resolved"
                      ? "green"
                      : issue.status === "In Progress"
                      ? "orange"
                      : "red",
                }}
              >
                {issue.status}
              </span>
            </p>

            <p style={{ color: "gray" }}>
              {new Date(issue.createdAt).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}