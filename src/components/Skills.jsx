import { useState } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaBootstrap,
  FaJava,
  FaDatabase,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiJavascript,
  SiSpringboot,
  SiMysql,
  SiPostman,
  SiVscodium,
  SiIntellijidea,
} from "react-icons/si";

export default function Skills() {
  const [activeTab, setActiveTab] = useState("Frontend");

  const skills = {
    Frontend: [
      { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
      { name: "React", icon: <FaReact className="text-cyan-400" /> },
      { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" /> },
    ],

    Backend: [
      { name: "Java", icon: <FaJava className="text-red-500" /> },
      { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
      { name: "SQL", icon: <FaDatabase className="text-sky-400" /> },
    ],

    Database: [
      { name: "MySQL", icon: <SiMysql className="text-blue-400" /> },
    ],

    FullStack: [
      { name: "Java Full Stack", icon: <FaReact className="text-accent" /> },
    ],

    Tools: [
      { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
      { name: "Git", icon: <FaGitAlt className="text-red-500" /> },
      { name: "GitHub", icon: <FaGithub className="text-gray-200" /> },
      {
        name: "VS Code",
        icon: <SiVscodium className="text-blue-500" />,
      },
      {
        name: "IntelliJ IDEA",
        icon: <SiIntellijidea className="text-pink-500" />,
      },
    ],
  };

  return (
    <section
      id="skills"
      className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-white py-20"
    >
      <h2 className="text-4xl font-bold text-center mb-14">Skills</h2>

      {/* TABS */}
      <div className="flex justify-center gap-4 mb-14 flex-wrap">
        {Object.keys(skills).map((tab) => (
          <div
            key={tab}
            onMouseEnter={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full font-medium cursor-pointer transition-all duration-300
              ${
                activeTab === tab
                  ? "bg-accent text-black shadow-lg scale-105"
                  : "bg-slate-800 hover:bg-slate-700"
              }`}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* GRID */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {skills[activeTab].map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-800/70 rounded-xl p-6 flex flex-col items-center gap-3
                         shadow-lg transform transition-all duration-300
                         hover:-translate-y-2 hover:scale-105 hover:shadow-2xl"
            >
              <div className="text-4xl">{skill.icon}</div>
              <p className="font-medium">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
