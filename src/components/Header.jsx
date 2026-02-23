import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Header() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    dark ? root.classList.add("dark") : root.classList.remove("dark");
  }, [dark]);

  return (
    <header className="fixed top-0 left-0 w-full bg-lightbg/80 dark:bg-primary/80 backdrop-blur-md shadow-md z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <a href="#home" className="text-xl font-bold tracking-wide">
          Ayush Bhardwaj Portfolio
        </a>

        {/* 3D NAV */}
        <nav className="hidden md:flex gap-6 perspective-1000">
          {["Home","About","Projects","Skills","Resume","Contact"].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="
                px-4 py-2 rounded-lg font-medium
                bg-white/70 dark:bg-slate-800/70
                text-black dark:text-white
                shadow-md
                transform transition-all duration-300
                hover:-translate-y-1
                hover:rotate-x-6
                hover:shadow-xl
                hover:bg-accent hover:text-black
              "
              style={{ transformStyle: "preserve-3d" }}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* THEME TOGGLE */}
          <button
            onClick={() => setDark(d => !d)}
            className="px-3 py-1 rounded-full border border-accent text-accent hover:bg-accent hover:text-black transition"
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>

          {/* SOCIAL LINKS */}
          <a
            href="https://github.com/Ayush5836-ops"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub className="text-2xl hover:text-accent cursor-pointer transition" />
          </a>

          <a
            href="https://www.linkedin.com/in/ayush-bhardwaj-660129338/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="text-2xl hover:text-accent cursor-pointer transition" />
          </a>

          <a
            href="https://www.instagram.com/ayush_bhardwaj_up12?igsh=MXhyMzlqMXBhd2JxZA=="
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram className="text-2xl hover:text-accent cursor-pointer transition" />
          </a>

        </div>
      </div>
    </header>
  );
}
