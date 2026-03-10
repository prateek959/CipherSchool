import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function AssignmentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [assignment, setAssignment] = useState(null);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");
  const [hint, setHint] = useState("");
  const [error, setError] = useState("");


  useEffect(() => {
    const fetchAssignment = async () => {
      setError("");
      try {
        const res = await fetch(`http://localhost:5000/assignments/${id}`);
        const data = await res.json();

        if (!res.ok) {
          setError(data.message || "Failed to fetch assignment.");
        } else {
          setAssignment(data);
        }
      } catch (err) {
        setError("Network error: Could not fetch assignment.");
      }
    };

    fetchAssignment();
  }, [id]);


  const runQuery = async () => {
    setError("");
    setResult("");
    try {
      const res = await fetch(`http://localhost:5000/test/query/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();

      if (!res.ok) setError(data.message || "Failed to run query.");
      else setResult(data.message || JSON.stringify(data));
    } catch (err) {
      setError("Network error: Could not run query.");
    }
  };


  const getHint = async () => {
    setError("");
    setHint("");
    try {
      const res = await fetch(`http://localhost:5000/test/hint/${id}`);
      const data = await res.json();

      if (!res.ok) setError(data.message || "Failed to fetch hint.");
      else setHint(data.hint);
    } catch (err) {
      setError("Network error: Could not fetch hint.");
    }
  };


  const totalTables = assignment?.tables?.length || 0;
  const totalColumns = assignment?.tables?.reduce(
    (sum, table) => sum + (table.columns?.length || 0),
    0
  );

  return (
    <div className="container">
      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back to Assignments
      </button>

      {/* Assignment Description and Metadata */}
      {assignment && (
        <div className="assignment-description">
          <h3>{assignment.title}</h3>
          <p><b>Description:</b> {assignment.description}</p>

          <h4>Database Info:</h4>
          <p>Total Tables: {totalTables}</p>
          <p>Total Columns: {totalColumns}</p>

          {assignment.tables && assignment.tables.length > 0 && (
            <div>
              <h5>Tables and Columns:</h5>
              <ul>
                {assignment.tables.map((table) => (
                  <li key={table.name}>
                    <b>{table.name}</b>: {table.columns.join(", ")}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <h2>Write SQL Query</h2>
      <div className="editor">
        <textarea
          className="editor__textarea"
          placeholder="Write your SQL query..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          required
        />

        <div className="editor__buttons">
          <button onClick={runQuery}>Run Query</button>
          <button onClick={getHint}>Get Hint</button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="result-box" style={{ color: "red" }}>
          <b>Error:</b> {error}
        </div>
      )}

      {/* Hint */}
      {hint && !error && (
        <div className="result-box">
          <b>Hint:</b> {hint}
        </div>
      )}

      {/* Query Result */}
      {result && !error && (
        <div className="result-box">
          <b>Result:</b> {result}
        </div>
      )}
    </div>
  );
}

export default AssignmentPage;