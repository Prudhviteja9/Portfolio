"use client";
import { useEffect, useRef, useState } from "react";

type Skill = { name: string; level: number };
type SkillBuckets = Record<string, Skill[]>;

// ✅ Your skills grouped + with starter proficiency levels (0–100)
const SKILLS: SkillBuckets = {
  "Programming & Frontend": [
    { name: "Python", level: 90 },
    { name: "JavaScript", level: 70 },
    { name: "TypeScript", level: 65 },
    { name: "React", level: 70 },
    { name: "Next.js", level: 65 },
    { name: "Tailwind CSS", level: 75 },
    { name: "HTML", level: 80 },
    { name: "CSS", level: 75 },
    { name: "Git", level: 85 },
    { name: "GitHub", level: 85 },
    { name: "Jupyter Notebooks", level: 90 },
    { name: "Streamlit", level: 80 },
    { name: "Flask", level: 75 },
    { name: "FastAPI", level: 70 },
    { name: "REST APIs", level: 80 },
    { name: "Docker", level: 65 },
  ],

  "ML, AI & NLP": [
    { name: "Machine Learning", level: 82 },
    { name: "Deep Learning", level: 65 },
    { name: "Natural Language Processing (NLP)", level: 72 },
    { name: "Retrieval-Augmented Generation (RAG)", level: 70 },
    { name: "Prompt Engineering", level: 78 },
    { name: "LangChain", level: 68 },
    { name: "OpenAI API", level: 75 },
    { name: "Scikit-Learn", level: 85 },
    { name: "TensorFlow", level: 60 },
    { name: "PyTorch", level: 60 },
    { name: "Pandas", level: 90 },
    { name: "NumPy", level: 88 },
    { name: "Matplotlib", level: 80 },
    { name: "Seaborn", level: 78 },
    { name: "Data Visualization", level: 82 },
  ],

  "Analytics & BI": [
    { name: "Tableau", level: 80 },
    { name: "Power BI", level: 78 },
    { name: "Exploratory Data Analysis (EDA)", level: 88 },
    { name: "A/B Testing", level: 72 },
    { name: "Data Modeling", level: 78 },
    { name: "ETL (Extract, Transform, Load)", level: 75 },
    { name: "Excel (Advanced Analytics)", level: 82 },
    { name: "Power Query", level: 76 },
    { name: "KPI Dashboards", level: 82 },
    { name: "Business Intelligence", level: 80 },
  ],

  "Finance & Forecasting": [
    { name: "Time Series Analysis", level: 78 },
    { name: "Time Series Forecasting", level: 78 },
    { name: "Financial Forecasting", level: 76 },
    { name: "Scenario Modeling", level: 74 },
    { name: "Profitability Analysis", level: 76 },
    { name: "Cost Optimization", level: 72 },
    { name: "Investment Analysis", level: 65 },
    { name: "Revenue Modeling", level: 74 },
    { name: "Budgeting & Financial Planning", level: 70 },
    { name: "Financial Modeling (Excel / Python)", level: 75 },
    { name: "Corporate Finance", level: 65 },
    { name: "Descriptive & Predictive Analytics", level: 82 },
  ],

  "Cloud, Data & Systems": [
    { name: "Google Cloud Platform (GCP)", level: 60 },
    { name: "Amazon Web Services (AWS)", level: 60 },
    { name: "Algorithms", level: 70 },
    { name: "Data Structures", level: 68 },
    { name: "PostgreSQL", level: 78 },
    { name: "MySQL", level: 75 },
    { name: "Database Design", level: 74 },
    { name: "Data Pipelines", level: 72 },
  ],
};

export default function SkillsSection() {
  // Animate bars when section enters viewport
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} className="py-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        Skills
        <hr className="w-6 h-1 mx-auto my-4 bg-teal-500 border-0 rounded" />
      </h1>

      {/* bucket cards */}
      <div className="grid lg:grid-cols-2 gap-8">
        {Object.entries(SKILLS).map(([bucket, list]) => (
          <div key={bucket} className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6">
            <h2 className="text-xl font-semibold mb-4">{bucket}</h2>

            <div className="space-y-4">
              {list.map((s) => (
                <div key={s.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{s.name}</span>
                    <span className="text-xs text-neutral-500">{s.level}%</span>
                  </div>

                  {/* track */}
                  <div className="h-3 w-full bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden shadow-inner">
                    {/* fill */}
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-[width] duration-[1400ms] ease-out"
                      style={{ width: inView ? `${s.level}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
