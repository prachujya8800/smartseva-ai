import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function Analytics() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    async function loadIssues() {
      const snapshot = await getDocs(collection(db, "issues"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setIssues(data);
    }

    loadIssues();
  }, []);

  // Statistics
  const totalIssues = issues.length;
  const resolved = issues.filter(
    (i) => i.status === "Resolved"
  ).length;

  const pending = issues.filter(
    (i) => i.status === "Reported"
  ).length;

  const inProgress = issues.filter(
    (i) => i.status === "In Progress"
  ).length;

  // Category Count
  const categoryMap = {};

  issues.forEach((issue) => {
    categoryMap[issue.category] =
      (categoryMap[issue.category] || 0) + 1;
  });

  const categoryData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  // Status Chart
  const statusData = [
    {
      name: "Reported",
      value: pending,
    },
    {
      name: "In Progress",
      value: inProgress,
    },
    {
      name: "Resolved",
      value: resolved,
    },
  ];

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        📊 Analytics Dashboard
      </h1>

      {/* Statistics */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}
      >
        <Card title="Total Issues" value={totalIssues} color="#2563eb" />

        <Card title="Reported" value={pending} color="#f59e0b" />

        <Card title="In Progress" value={inProgress} color="#8b5cf6" />

        <Card title="Resolved" value={resolved} color="#10b981" />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
        }}
      >
        {/* Pie Chart */}

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,.1)",
          }}
        >
          <h2>Issues by Category</h2>

          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,.1)",
          }}
        >
          <h2>Status Overview</h2>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="value" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Summary */}

      <div
        style={{
          marginTop: "40px",
          background: "#111827",
          color: "white",
          padding: "25px",
          borderRadius: "12px",
        }}
      >
        <h2>🤖 AI Summary</h2>

        <p>
          Total complaints received: <b>{totalIssues}</b>
        </p>

        <p>
          Resolved complaints: <b>{resolved}</b>
        </p>

        <p>
          Pending complaints: <b>{pending}</b>
        </p>

        <p>
          Recommendation:
          {resolved < pending
            ? " Increase workforce to clear pending complaints."
            : " Complaint resolution is on track."}
        </p>
      </div>
    </div>
  );
}

function Card({ title, value, color }) {
  return (
    <div
      style={{
        background: color,
        color: "white",
        padding: "20px",
        borderRadius: "12px",
        minWidth: "220px",
        textAlign: "center",
      }}
    >
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}