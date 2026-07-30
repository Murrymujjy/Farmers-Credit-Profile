import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { features, howItWorks, stats, testimonials } from "../data/content";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-forest-800 via-forest-700 to-forest-600 text-cream-50">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, #fff 0, transparent 35%), radial-gradient(circle at 85% 0%, #fff 0, transparent 30%)",
          }}
        />
        <div className="section relative grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="chip bg-wheat-300/90 text-forest-900">Built for farmers &amp; lenders</span>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-cream-50 sm:text-5xl">
              Fair credit scoring rooted in real community context.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-cream-100/90">
              FarmLedger uses machine learning to estimate a farmer's creditworthiness from
              everyday factors — education, community ties, phone access, and support networks —
              so smallholder farmers get a fair shot and lenders get a clearer signal.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/farmer-profile" className="btn-primary bg-wheat-400 text-forest-950 hover:bg-wheat-300">
                Check my eligibility
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
              <Link to="/lender-dashboard" className="btn-secondary border-cream-100 text-cream-50 hover:bg-forest-700">
                I'm a lender
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-sage-100/20 bg-forest-900/40 p-6 shadow-sm backdrop-blur"
              >
                <p className="font-display text-3xl font-semibold text-wheat-300">{s.value}</p>
                <p className="mt-1 text-sm text-cream-100/80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="mx-auto max-w-2xl text-center">
          <span className="chip">How it works</span>
          <h2 className="mt-3 text-3xl font-semibold">From a few questions to a clear next step</h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((item) => (
            <div key={item.step} className="card p-6">
              <span className="font-display text-2xl font-semibold text-sage-500">{item.step}</span>
              <h3 className="mt-3 text-lg font-semibold text-forest-900">{item.title}</h3>
              <p className="mt-2 text-sm text-earth-700">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-sage-50/60">
        <div className="section">
          <div className="mx-auto max-w-2xl text-center">
            <span className="chip">Everything in one place</span>
            <h2 className="mt-3 text-3xl font-semibold">A complete toolkit for credit-smart farming</h2>
            <p className="mt-3 text-earth-700">
              Six focused tools for farmers, lenders, and everyone who supports them.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Link key={f.title} to={f.to} className="card group p-6 transition hover:-translate-y-1 hover:shadow-md">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-700 group-hover:bg-forest-700 group-hover:text-cream-50">
                  <Icon name={f.icon as never} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-forest-900">{f.title}</h3>
                <p className="mt-2 text-sm text-earth-700">{f.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-forest-700">
                  Explore <Icon name="arrow-right" className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="mx-auto max-w-2xl text-center">
          <span className="chip">Real impact</span>
          <h2 className="mt-3 text-3xl font-semibold">Trusted by farmers and lenders alike</h2>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="card flex h-full flex-col justify-between p-6">
              <p className="text-earth-800">“{t.quote}”</p>
              <footer className="mt-4 text-sm">
                <p className="font-semibold text-forest-900">{t.name}</p>
                <p className="text-earth-600">{t.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-forest-700 bg-forest-800 p-10 text-center shadow-sm sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="text-2xl font-semibold text-cream-50 sm:text-3xl">Ready to see your score?</h2>
            <p className="mt-2 max-w-lg text-cream-100/85">
              It takes less than two minutes and gives you tips you can act on right away.
            </p>
          </div>
          <Link to="/farmer-profile" className="btn-primary bg-wheat-400 text-forest-950 hover:bg-wheat-300">
            Start now
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
