import { useState } from "react";
import Icon from "./Icon";

export default function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-sage-200/70 overflow-hidden rounded-2xl border border-sage-200/60 bg-cream-50">
      {items.map((item, i) => (
        <div key={item.question}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
          >
            <span className="font-medium text-forest-900">{item.question}</span>
            <Icon name="arrow-right" className={`h-4 w-4 flex-shrink-0 text-forest-600 transition ${open === i ? "rotate-90" : ""}`} />
          </button>
          {open === i && <div className="px-6 pb-4 text-sm text-earth-700">{item.answer}</div>}
        </div>
      ))}
    </div>
  );
}
