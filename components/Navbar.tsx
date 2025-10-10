"use client";
import Link from "next/link";

export default function Navbar() {
  const links = [
    { href: "#home", label: "Home" },       // ✅ corrected to lowercase
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/60 dark:bg-neutral-900/60 border-b border-neutral-200 dark:border-neutral-800">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* 🔹 Clicking your name scrolls to the hero section (#home) */}
        <a href="#home" className="font-semibold text-lg hover:opacity-80">
          Prudhvi Teja Yedla
        </a>

        <div className="flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm hover:opacity-70 transition-opacity duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
