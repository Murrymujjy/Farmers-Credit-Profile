import { useRef, useState } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import Icon from "../components/Icon";
import { fetchSampleCsv, predictBatch, type BatchResponse } from "../lib/api";

const COLORS = ["#3f7f56", "#d69a2f"];

function toCsv(result: BatchResponse): string {
  if (result.rows.length === 0) return "";
  const headers = Object.keys(result.rows[0]);
  const lines = [headers.join(",")];
  for (const row of result.rows) {
    lines.push(headers.map((h) => String(row[h] ?? "")).join(","));
  }
  return lines.join("\n");
}

function downloadFile(filename: string, content: string, mime = "text/csv") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function LenderDashboard() {
  const [result, setResult] = useState<BatchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setLoading(true);
    setError(null);
    try {
      const res = await predictBatch(file);
      setResult(res);
    } catch {
      setError("Couldn't process that file. Make sure it's a CSV with the required columns.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const downloadSample = async () => {
    const csv = await fetchSampleCsv();
    downloadFile("sample_farmer_data.csv", csv);
  };

  const chartData = result
    ? [
        { name: "Approved", value: result.summary.approved },
        { name: "Declined", value: result.summary.declined },
      ]
    : [];

  return (
    <div className="section">
      <div className="mx-auto max-w-2xl text-center">
        <span className="chip">Lender Dashboard</span>
        <h1 className="mt-3 text-3xl font-semibold text-forest-900">Batch credit scoring</h1>
        <p className="mt-2 text-earth-700">
          Upload a CSV of applicants to score them all at once, complete with summary charts and a
          downloadable report.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="card p-6">
          <h2 className="font-semibold text-forest-900">1. Required columns</h2>
          <ul className="mt-3 space-y-1 text-sm text-earth-700">
            <li><code className="rounded bg-sage-100 px-1.5 py-0.5">age</code> — age of the farmer</li>
            <li><code className="rounded bg-sage-100 px-1.5 py-0.5">years_in_community</code></li>
            <li><code className="rounded bg-sage-100 px-1.5 py-0.5">education_level</code> — encoded 0–8</li>
            <li><code className="rounded bg-sage-100 px-1.5 py-0.5">phone_access</code> — 1 or 0</li>
            <li><code className="rounded bg-sage-100 px-1.5 py-0.5">sector</code> — 1 rural, 0 urban</li>
            <li><code className="rounded bg-sage-100 px-1.5 py-0.5">women_support_access</code> — 1 or 0</li>
          </ul>
          <button type="button" onClick={downloadSample} className="btn-secondary mt-4 w-full text-sm">
            <Icon name="download" className="h-4 w-4" /> Download sample CSV
          </button>

          <h2 className="mt-6 font-semibold text-forest-900">2. Upload</h2>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFile(file);
            }}
            onClick={() => inputRef.current?.click()}
            className={`mt-3 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-8 text-center transition ${
              dragActive ? "border-forest-600 bg-forest-50" : "border-sage-300"
            }`}
          >
            <Icon name="upload" className="h-8 w-8 text-forest-600" />
            <p className="text-sm text-earth-700">Drag & drop a CSV here, or click to browse</p>
            <input
              ref={inputRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
          </div>
          {loading && <p className="mt-3 text-sm text-earth-600">Scoring applicants...</p>}
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        </div>

        <div className="card p-6">
          <h2 className="font-semibold text-forest-900">Results</h2>
          {!result && <p className="mt-4 text-sm text-earth-600">Upload a CSV to see predictions here.</p>}

          {result && (
            <>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-sage-50 p-4">
                  <p className="text-2xl font-semibold text-forest-900">{result.summary.total}</p>
                  <p className="text-xs text-earth-600">Applicants</p>
                </div>
                <div className="rounded-xl bg-forest-50 p-4">
                  <p className="text-2xl font-semibold text-forest-700">{result.summary.approved}</p>
                  <p className="text-xs text-earth-600">Approved</p>
                </div>
                <div className="rounded-xl bg-wheat-50 p-4">
                  <p className="text-2xl font-semibold text-wheat-700">{result.summary.declined}</p>
                  <p className="text-xs text-earth-600">Declined</p>
                </div>
              </div>

              <div className="mt-6 h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                      {chartData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 max-h-72 overflow-auto rounded-xl border border-sage-200">
                <table className="w-full text-left text-sm">
                  <thead className="sticky top-0 bg-sage-50 text-earth-700">
                    <tr>
                      <th className="px-3 py-2">Age</th>
                      <th className="px-3 py-2">Sector</th>
                      <th className="px-3 py-2">Education</th>
                      <th className="px-3 py-2">Prediction</th>
                      <th className="px-3 py-2">Confidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sage-100">
                    {result.rows.map((row, i) => (
                      <tr key={i}>
                        <td className="px-3 py-2">{row.age}</td>
                        <td className="px-3 py-2">{row.sector === 1 ? "Rural" : "Urban"}</td>
                        <td className="px-3 py-2">{row.education_level}</td>
                        <td className="px-3 py-2">
                          <span className={row.approved ? "text-forest-700" : "text-wheat-700"}>
                            {row.approved ? "Approved" : "Declined"}
                          </span>
                        </td>
                        <td className="px-3 py-2">{row.confidence != null ? `${Math.round(row.confidence * 100)}%` : "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                type="button"
                onClick={() => downloadFile("credit_predictions.csv", toCsv(result))}
                className="btn-primary mt-4 w-full text-sm"
              >
                <Icon name="download" className="h-4 w-4" /> Download results as CSV
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
