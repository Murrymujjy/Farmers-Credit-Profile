import Icon from "../components/Icon";
import { team } from "../data/content";

export default function About() {
  return (
    <div>
      <section className="bg-forest-800 text-cream-50">
        <div className="section text-center">
          <span className="chip bg-wheat-300/90 text-forest-900">About FarmLedger</span>
          <h1 className="mt-4 text-4xl font-semibold">Bridging the data gap in rural credit</h1>
          <p className="mx-auto mt-4 max-w-2xl text-cream-100/90">
            In many rural areas, access to formal credit is limited because lenders lack
            reliable data to make decisions. FarmLedger uses machine learning to close that gap.
          </p>
        </div>
      </section>

      <section className="section grid gap-10 lg:grid-cols-2">
        <div className="card p-8">
          <h2 className="text-2xl font-semibold text-forest-900">The problem</h2>
          <p className="mt-3 text-earth-700">
            Smallholder farmers are frequently excluded from formal financial services, not
            because they are poor credit risks, but because there is no structured way to
            assess them. This locks farmers out of loans that could grow their operations, and
            leaves lenders without a scalable way to reach rural communities.
          </p>
        </div>
        <div className="card p-8">
          <h2 className="text-2xl font-semibold text-forest-900">Our approach</h2>
          <p className="mt-3 text-earth-700">
            We trained several models — Logistic Regression, Decision Tree, and Random Forest —
            on demographic and socio-economic survey data. The platform lets farmers self-check
            their standing, lets lenders batch-screen applicants, and surfaces the factors that
            matter most so everyone understands the "why" behind a score.
          </p>
        </div>
      </section>

      <section className="bg-sage-50/60">
        <div className="section">
          <div className="mx-auto max-w-2xl text-center">
            <span className="chip">Who we serve</span>
            <h2 className="mt-3 text-3xl font-semibold">Three audiences, one platform</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="card p-6">
              <Icon name="users" className="h-8 w-8 text-forest-700" />
              <h3 className="mt-4 text-lg font-semibold text-forest-900">Farmers</h3>
              <p className="mt-2 text-sm text-earth-700">Check eligibility and get concrete tips to improve their profile.</p>
            </div>
            <div className="card p-6">
              <Icon name="chart" className="h-8 w-8 text-forest-700" />
              <h3 className="mt-4 text-lg font-semibold text-forest-900">Lenders</h3>
              <p className="mt-2 text-sm text-earth-700">Batch-score applicants and prioritize outreach with data-backed confidence.</p>
            </div>
            <div className="card p-6">
              <Icon name="insights" className="h-8 w-8 text-forest-700" />
              <h3 className="mt-4 text-lg font-semibold text-forest-900">Policymakers</h3>
              <p className="mt-2 text-sm text-earth-700">Explore aggregate insights to design better rural finance programs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-2xl text-center">
          <span className="chip">The team</span>
          <h2 className="mt-3 text-3xl font-semibold">Built by a small, focused team</h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="card p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-100 text-lg font-semibold text-forest-700">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <p className="mt-3 font-semibold text-forest-900">{member.name}</p>
              <p className="text-sm text-earth-600">{member.role}</p>
              {member.link && (
                <a href={member.link} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-forest-700 underline">
                  LinkedIn
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
