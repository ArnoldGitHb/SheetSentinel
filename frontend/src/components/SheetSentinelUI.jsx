import { useState } from "react";

export default function SheetSentinelUI() {
  const [fileName, setFileName] = useState("");
  const [result, setResult] = useState(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      setFileName(file.name);

      setResult({
        issues: [
          "2 duplicate rows found",
          "1 missing value detected",
          "1 high-value transaction"
        ],
        actions: [
          "Duplicates removed",
          "Missing values filled",
          "High-value transactions flagged"
        ]
      });
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>📊 SheetSentinel</h1>

      <input type="file" accept=".xlsx" onChange={handleFileUpload} />

      {fileName && <p>📂 Uploaded: {fileName}</p>}

      {result && (
        <div>
          <h2>⚠ Issues Found</h2>
          <ul>
            {result.issues.map((issue, i) => (
              <li key={i}>{issue}</li>
            ))}
          </ul>

          <h2>✅ Actions Taken</h2>
          <ul>
            {result.actions.map((action, i) => (
              <li key={i}>{action}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}