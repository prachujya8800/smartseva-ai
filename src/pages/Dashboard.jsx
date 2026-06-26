import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { NextCursorPage } from "openai/pagination";

export default function Dashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  // Statistics
  const [total, setTotal] = useState(0);
  const [reported, setReported] = useState(0);
  const [inProgress, setInProgress] = useState(0);
  const [resolved, setResolved] = useState(0);

  // Search & Filters
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    async function loadIssues() {
      try {
        const unsubscribe = onSnapshot(
  collection(db, "issues"),
  (snapshot) => {
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setIssues(data);

    setTotal(data.length);
    setReported(data.filter(i => i.status === "Reported").length);
    setInProgress(data.filter(i => i.status === "In Progress").length);
    setResolved(data.filter(i => i.status === "Resolved").length);
  }
);

return () => unsubscribe();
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

        // Statistics
        setTotal(data.length);
        setReported(data.filter((i) => i.status === "Reported").length);
        setInProgress(data.filter((i) => i.status === "In Progress").length);
        setResolved(data.filter((i) => i.status === "Resolved").length);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadIssues();
  }, []);

  const filteredIssues = issues.filter((issue) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      issue.description?.toLowerCase().includes(searchText) ||
      issue.category?.toLowerCase().includes(searchText) ||
      issue.department?.toLowerCase().includes(searchText);

    const matchesCategory =
      categoryFilter === "All" ||
      issue.category === categoryFilter;

    const matchesStatus =
      statusFilter === "All" ||
      issue.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  if (loading) {
    return (
      <div style={{ padding: 30 }}>
        <h2>Loading Issues...</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "20px auto",
        padding: "20px",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        📋 SmartSeva AI Dashboard
      </h1>

      {/* Statistics */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "30px",
          justifyContent: "center",
        }}
      >
        <StatCard title="Total Issues" value={total} color="#3498db" />

        <StatCard title="Reported" value={reported} color="#f39c12" />

        <StatCard
          title="In Progress"
          value={inProgress}
          color="#9b59b6"
        />

        <StatCard title="Resolved" value={resolved} color="#27ae60" />
      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="🔍 Search Issues..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
        }}
      />

      {/* Filters */}

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "25px",
          flexWrap: "wrap",
        }}
      >
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option>All</option>
          <option>Road Hazard</option>
          <option>Garbage</option>
          <option>Water Leakage</option>
          <option>Electricity</option>
          <option>Street Light</option>
          <option>General Issue</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>All</option>
          <option>Reported</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
      </div>

      {/* Issues */}

      {filteredIssues.length === 0 ? (
        <h3>No matching issues found.</h3>
      ) : (
        filteredIssues.map((issue) => (
          <div
            key={issue.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              marginBottom: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            {issue.imageUrl && (
              <img
                src={issue.imageUrl}
                alt="Issue"
                style={{
                  width: "100%",
                  maxWidth: "400px",
                  borderRadius: "10px",
                  marginBottom: "15px",
                }}
              />
            )}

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
              <strong>Priority:</strong>{" "}
              <span
                style={{
                  color:
                    issue.priority === "High"
                      ? "red"
                      : issue.priority === "Medium"
                      ? "orange"
                      : "green",
                  fontWeight: "bold",
                }}
              >
                {issue.priority}
              </span>
            </p>

            <p>
              <strong>Department:</strong> {issue.department}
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
                  fontWeight: "bold",
                }}
              >
                {issue.status}
              </span>
            </p>

            {issue.latitude && issue.longitude && (
              <>
                <p>
                  <strong>Latitude:</strong> {issue.latitude}
                </p>

                <p>
                  <strong>Longitude:</strong> {issue.longitude}
                </p>

                <a
                  href={`https://www.google.com/maps?q=${issue.latitude},${issue.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  📍 Open in Google Maps
                </a>
              </>
            )}

            <p style={{ marginTop: "15px", color: "#666" }}>
              {issue.createdAt
                ? new Date(issue.createdAt).toLocaleString()
                : ""}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        background: color,
        color: "white",
        padding: "20px",
        borderRadius: "10px",
        minWidth: "180px",
        textAlign: "center",
      }}
    >
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}NextCursorPage