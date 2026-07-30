import { useState } from "react";
import Icon from "../components/Icon";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <div className="section max-w-3xl">
      <div className="mx-auto max-w-2xl text-center">
        <span className="chip">Contact</span>
        <h1 className="mt-3 text-3xl font-semibold text-forest-900">Get in touch</h1>
        <p className="mt-2 text-earth-700">Questions, partnership ideas, or feedback — we'd love to hear from you.</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="card space-y-4 p-6">
          <div className="flex items-start gap-3">
            <Icon name="chat" className="mt-0.5 h-5 w-5 text-forest-700" />
            <div>
              <p className="font-semibold text-forest-900">Email</p>
              <p className="text-sm text-earth-700">hello@farmledger.app</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Icon name="phone" className="mt-0.5 h-5 w-5 text-forest-700" />
            <div>
              <p className="font-semibold text-forest-900">Support</p>
              <p className="text-sm text-earth-700">Available for farmers and lender partners on request.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Icon name="users" className="mt-0.5 h-5 w-5 text-forest-700" />
            <div>
              <p className="font-semibold text-forest-900">Partnerships</p>
              <p className="text-sm text-earth-700">Cooperatives and microfinance institutions are welcome to reach out.</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Icon name="check" className="h-10 w-10 text-forest-600" />
              <p className="mt-3 font-semibold text-forest-900">Message sent</p>
              <p className="mt-1 text-sm text-earth-700">Thanks for reaching out — we'll get back to you soon.</p>
            </div>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div>
                <label className="block text-sm font-medium text-forest-900">Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-sage-200 px-4 py-2.5 text-sm focus:border-forest-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-forest-900">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-sage-200 px-4 py-2.5 text-sm focus:border-forest-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-forest-900">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-sage-200 px-4 py-2.5 text-sm focus:border-forest-500 focus:outline-none"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
