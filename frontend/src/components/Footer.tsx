import { Link } from "react-router-dom";
import { useState } from "react";
import Icon from "./Icon";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="border-t border-sage-200/60 bg-forest-950 text-cream-100">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sage-500 text-forest-950">
                <Icon name="sprout" className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-semibold">FarmLedger</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-cream-200/80">
              AI-powered creditworthiness scoring that helps farmers and lenders make fair,
              data-driven decisions rooted in real community context.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-wheat-300">Platform</h3>
            <ul className="space-y-2 text-sm text-cream-200/80">
              <li><Link to="/farmer-profile" className="hover:text-cream-50">Farmer Profile</Link></li>
              <li><Link to="/lender-dashboard" className="hover:text-cream-50">Lender Dashboard</Link></li>
              <li><Link to="/chatbot" className="hover:text-cream-50">AI Assistant</Link></li>
              <li><Link to="/insights" className="hover:text-cream-50">Insights</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-wheat-300">Learn</h3>
            <ul className="space-y-2 text-sm text-cream-200/80">
              <li><Link to="/resources" className="hover:text-cream-50">Resource Hub</Link></li>
              <li><Link to="/calculator" className="hover:text-cream-50">Loan Calculator</Link></li>
              <li><Link to="/faq" className="hover:text-cream-50">FAQ</Link></li>
              <li><Link to="/about" className="hover:text-cream-50">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-cream-50">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-wheat-300">Stay in the loop</h3>
            <p className="mb-3 text-sm text-cream-200/80">Occasional updates on new features and farmer resources.</p>
            {subscribed ? (
              <p className="flex items-center gap-2 text-sm text-sage-300">
                <Icon name="check" className="h-4 w-4" /> Thanks — you're on the list.
              </p>
            ) : (
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-full border border-sage-700 bg-forest-900 px-4 py-2 text-sm text-cream-50 placeholder:text-cream-200/50 focus:outline-none focus:ring-2 focus:ring-sage-400"
                />
                <button type="submit" className="rounded-full bg-wheat-400 px-4 py-2 text-sm font-semibold text-forest-950">
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-sage-800/60 pt-6 text-sm text-cream-200/70 sm:flex-row">
          <p>© {new Date().getFullYear()} FarmLedger. Built for farmers, lenders, and communities.</p>
          <p>Made with care by the Farm Ledger team.</p>
        </div>
      </div>
    </footer>
  );
}
