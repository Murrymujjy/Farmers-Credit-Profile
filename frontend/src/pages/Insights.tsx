import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { fetchFeatureImportance, fetchModels, type FeatureImportance, type ModelInfo } from "../lib/api";
import { powerBiUrl } from "../data/content";

const FEATURE_LABELS: Record<string, string> = {
  age: "Age",
  years_in_community: "Years in community",
  education_level: "Education level",
  phone_access: "Phone access",
  sector: "Rural / urban sector",
  women_support_access: "Women's support access",
};

export default function Insights() {
  const [models, setModels] = useState<ModelInfo[]>([]);
  const [selectedModel, setSelectedModel] = useState<string | undefined>();
  const [importance, setImportance] = useState<FeatureImportance | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchModels().then((res) => {
      setModels(res.models);
      setSelectedModel(res.default ?? undefined);
    });
  }, []);

  useEffect(() => {
    if (!selectedModel) return;
    fetchFeatureImportance(selectedModel)
      .then(setImportance)
      .catch(() => setError("Feature importance isn't available for this model."));
  }, [selectedModel]);

  const chartData = (importance?.features ?? [])
    .map((f) => ({ name: FEATURE_LABELS[f.feature] ?? f.feature, importance: Math.round(f.importance * 1000) / 10 }))
    .sort((a, b) => b.importance - a.importance);

  return (
    <div className="section">
      <div className="mx-auto max-w-2xl text-center">
        <span className="chip">Insights &amp; Analytics</span>
        <h1 className="mt-3 text-3xl font-semibold text-forest-900">What drives the score?</h1>
        <p className="mt-2 text-earth-700">
          Understand which factors influence predictions the most, and explore the full Power BI dashboard.
        </p>
      </div>

      <div className="mt-8 card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-forest-900">Feature importance</h2>
          <div className="flex gap-2">
            {models.map((m) => (
              <button
                key={m.key}
                type="button"
                disabled={!m.available}
                onClick={() => setSelectedModel(m.key)}
                className={`rounded-full border px-3 py-1.5 text-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
                  selectedModel === m.key ? "border-forest-700 bg-forest-700 text-cream-50" : "border-sage-200 text-earth-700 hover:bg-sage-50"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        {chartData.length > 0 && (
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e9ebdd" horizontal={false} />
                <XAxis type="number" unit="%" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="name" width={160} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => [`${v}%`, "Relative importance"]} />
                <Bar dataKey="importance" fill="#3f7f56" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="mt-8 card p-6">
        <h2 className="font-semibold text-forest-900">Power BI dashboard</h2>
        <p className="mt-1 text-sm text-earth-600">
          A deeper, interactive breakdown of approval trends across the full historical dataset.
        </p>
        <div className="mt-4 overflow-hidden rounded-xl border border-sage-200">
          <iframe
            title="Power BI dashboard"
            src={powerBiUrl}
            className="h-[600px] w-full"
            frameBorder={0}
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
