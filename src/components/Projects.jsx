const projects = [
  {
    title: "Amazon Clone Web Application",
    desc: "A full-stack Amazon Clone web application that replicates core e-commerce features such as user authentication, product listing, and dashboard management The project is currently in development, and new modules like cart, order tracking, and payment integration will be added soon.",
    tech: ["React.js", "Bootstrap","Java Spring Boot","MySQL","Maven"],
    link: "https://github.com/Ayush5836-ops/amazon-clone-fullstack/ (Under development)",
  },
  {
    title: "Sunshine Store Website",
    desc: "The Sunshine Store is a responsive e-commerce web app that allows users to browse, search, and purchase products with ease. It features a smooth shopping experience with dynamic product display and user-friendly navigation across devices.",
    tech: ["React.js", "Bootstrap", "MongoDB"],
    link: "https://sunshine-store-project.netlify.app/",
  },
  {
    title: "3D Animated Portfolio Website",
    desc: "An interactive personal portfolio website built with React.js, Tailwind CSS, and Framer Motion to showcase my skills, projects, and journey. It features smooth 3D animations, dark/light mode toggle, and a modern responsive design. Deployed on Netlify with GitHub and LinkedIn integration for professional branding.",
    tech: ["React.js", "Tailwind"],
    link: "https://portfolioayush9055.netlify.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section bg-gray-100 dark:bg-slate-800 text-black dark:text-gray-100">
      <h2 className="text-3xl font-bold mb-12 text-center text-primary dark:text-white">Projects</h2>
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {projects.map((project, i) => (
          <div key={i} className="glass-card tilt-card hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold text-primary dark:text-white">{project.title}</h3>
            <p className="mt-2 text-gray-700 dark:text-gray-300">{project.desc}</p>
            <div className="mt-4 flex gap-2 flex-wrap">
              {project.tech.map((t, j) => (
                <span key={j} className="bg-accent text-black px-2 py-1 rounded text-sm">{t}</span>
              ))}
            </div>
            <a href={project.link} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sky-600 dark:text-accent hover:underline">
              {project.link === "#" ? "Coming Soon" : "Live Demo →"}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
