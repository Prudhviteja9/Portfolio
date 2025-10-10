export default function ExperienceSection() {
  const items = [
    {
      company: "ShopTropicals",
      role: "Corporate Analyst",
      period: "Aug 2025 — Present · Hybrid · West Palm Beach, FL",
      bullets: [
        "Analyze sales, cost, and marketing data to surface profitability and growth opportunities.",
        "Build automated weekly reports and dashboards (Python/SQL + BI) for decision-making.",
        "Partner with founder on AI-driven workflows (reporting, customer insights, ops).",
      ],
    },
    {
      company: "Cura",
      role: "Data Analyst",
      period: "Sep 2021 — May 2023 · On-site · India",
      bullets: [
        "Streamlined data processes and improved reporting accuracy across teams.",
        "Designed interactive dashboards and optimized SQL pipelines for performance.",
        "Collaborated with stakeholders to translate business questions into analytics.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        Experience
        <hr className="w-6 h-1 mx-auto my-4 bg-teal-500 border-0 rounded" />
      </h1>

      <div className="space-y-10">
        {items.map((e) => (
          <div key={e.company} className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6">
            <div className="flex items-baseline justify-between flex-wrap gap-2">
              <h2 className="text-2xl font-semibold">{e.role} — {e.company}</h2>
              <span className="text-sm text-neutral-500">{e.period}</span>
            </div>
            <ul className="list-disc ml-6 mt-3 text-neutral-700 dark:text-neutral-400 space-y-1">
              {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
