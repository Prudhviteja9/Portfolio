export default function EducationSection() {
  const schools = [
    {
      name: "Florida Atlantic University",
      degree: "M.S. in Data Science & Analytics",
      period: "Aug 2023 — May 2025",
    },
    {
      name: "GITAM Deemed University",
      degree: "B.Tech, Electrical and Electronics Engineering",
      period: "June 2017 — May 2021",
    },
  ];

  return (
    <section id="education" className="py-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        Education
        <hr className="w-6 h-1 mx-auto my-4 bg-teal-500 border-0 rounded" />
      </h1>
      <div className="grid md:grid-cols-2 gap-6">
        {schools.map((s) => (
          <div key={s.name} className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6">
            <h3 className="text-xl font-semibold">{s.name}</h3>
            <p className="text-neutral-700 dark:text-neutral-300">{s.degree}</p>
            <p className="text-sm text-neutral-500">{s.period}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
