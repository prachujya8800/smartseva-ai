import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db, auth } from "../firebase";
import { analyzeIssue } from "../gemini";

export default function ReportIssue() {
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!description.trim()) {
      alert("Please enter an issue description.");
      return;
    }

    if (!auth.currentUser) {
      alert("Please login first.");
      return;
    }

    try {
      setLoading(true);

      // Analyze issue using AI
      const aiResult = await analyzeIssue(description);

      setAnalysis(aiResult);

      // Save to Firestore
      await addDoc(collection(db, "issues"), {
        description,

        category: aiResult.category,
        severity: aiResult.severity,
        department: aiResult.department,
        priority: aiResult.priority,

        status: "Reported",

        createdAt: new Date().toISOString(),

        userId: auth.currentUser.uid,
        userName: auth.currentUser.displayName,
        userEmail: auth.currentUser.email,
      });

      alert("Issue Reported Successfully!");

      setDescription("");
      setFile(null);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1>🚨 Report Issue</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <br />
        <br />

        <textarea
          rows="6"
          cols="60"
          placeholder="Describe the issue..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br />
        <br />

        <button type="submit" disabled={loading}>
          {loading ? "Analyzing..." : "Submit Issue"}
        </button>
      </form>

      {analysis && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            background: "#f8f8f8",
          }}
        >
          <h2>🤖 AI Analysis</h2>

          <p>
            <strong>Category:</strong> {analysis.category}
          </p>

          <p>
            <strong>Severity:</strong> {analysis.severity}
          </p>

          <p>
            <strong>Department:</strong> {analysis.department}
          </p>

          <p>
            <strong>Priority:</strong> {analysis.priority}
          </p>
        </div>
      )}
    </div>
  );
}