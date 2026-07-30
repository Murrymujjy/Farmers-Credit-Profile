import { useMemo, useState } from "react";
import Icon from "../components/Icon";
import { resourceArticles } from "../data/content";

export default function Resources() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(resourceArticles.map((a) => a.category)))],
    []
  );
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? resourceArticles : resourceArticles.filter((a) => a.category === active);

  return (
    <div className="section">
      <div className="mx-auto max-w-2xl text-center">
        <span className="chip">Resource Hub</span>
        <h1 className="mt-3 text-3xl font-semibold text-forest-900">Learn how to strengthen your profile</h1>
        <p className="mt-2 text-earth-700">
          Practical, plain-language guides for farmers, cooperatives, and lenders.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              active === c ? "border-forest-700 bg-forest-700 text-cream-50" : "border-sage-200 text-earth-700 hover:bg-sage-50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <article key={article.title} className="card flex h-full flex-col p-6">
            <span className="chip w-fit">{article.category}</span>
            <h2 className="mt-3 text-lg font-semibold text-forest-900">{article.title}</h2>
            <p className="mt-2 flex-1 text-sm text-earth-700">{article.summary}</p>
            <div className="mt-4 flex items-center gap-2 text-xs text-earth-500">
              <Icon name="book" className="h-4 w-4" /> {article.readTime}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
