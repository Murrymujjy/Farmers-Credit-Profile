import Accordion from "../components/Accordion";
import { faqs } from "../data/content";

export default function FAQ() {
  return (
    <div className="section max-w-3xl">
      <div className="mx-auto max-w-2xl text-center">
        <span className="chip">FAQ</span>
        <h1 className="mt-3 text-3xl font-semibold text-forest-900">Frequently asked questions</h1>
        <p className="mt-2 text-earth-700">Everything you need to know about how FarmLedger works.</p>
      </div>
      <div className="mt-8">
        <Accordion items={faqs} />
      </div>
    </div>
  );
}
