import Image from "next/image";

const site = {
  name: "Prudhvi Teja Yedla",
  role: "AI & Data Engineer • Corporate Analyst",
  location: "West Palm Beach, FL",
  blurb:
    "I build data & AI products that drive revenue and efficiency. Focus: RAG, analytics, and growth experiments.",
  email: "yedlaprudhviteja9@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/prudhvi-teja-yedla-272163162/" },
    { label: "GitHub", href: "https://github.com/Prudhviteja9" },
  ],
};

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20" id="home">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Section */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            {site.name}
          </h1>
          <p className="mt-2 text-lg text-neutral-700 dark:text-neutral-300">
            {site.role} — {site.location}
          </p>

          <p className="mt-6 text-neutral-800 dark:text-neutral-200">
            {site.blurb}
          </p>

          {/* Buttons Section */}
          <div className="mt-6 flex gap-3">
            <a
              href="#projects"
              className="rounded-2xl px-5 py-2.5 border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              View Projects
            </a>
          </div>

          {/* Socials + Email */}
          <div className="mt-6 flex flex-wrap gap-4 items-center">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-teal-500 transition-colors"
              >
                {s.label}
              </a>
            ))}

            {/* Email displayed directly */}
            <span className="text-sm text-neutral-600 dark:text-neutral-300">
              📧 {site.email}
            </span>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="justify-self-center">
          <Image
            src="/Prudhviteja.png"
            alt="Prudhvi Teja Yedla"
            width={360}
            height={360}
            className="rounded-3xl object-cover shadow"
            priority
          />
        </div>
      </div>
    </section>
  );
}
