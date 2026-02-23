import { motion } from "framer-motion";
import profile from "../assets/profile.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex items-center justify-center bg-primary text-white pt-20 overflow-visible"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        {/* Profile Image */}
        <div className="flex justify-center overflow-visible">
          <motion.img
            src={profile}
            alt="Ayush Bhardwaj"
            className="w-36 h-36 rounded-full mb-6 border-4 border-accent object-cover cursor-pointer"
            animate={{ y: [0, -8, 0] }}
            whileHover={{ scale: 1.5 }}     // 🔥 150% zoom
            whileTap={{ scale: 1.4 }}
            transition={{
              y: { repeat: Infinity, duration: 4 },
              scale: { type: "spring", stiffness: 200, damping: 10 },
            }}
          />
        </div>

        {/* Text */}
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Ayush Bhardwaj
        </h1>

        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Web Developer, Full Stack Developer
        </p>

        <p className="text-sm md:text-base text-gray-400 max-w-3xl mx-auto mt-3 px-4">
          Motivated and focused Java Full Stack Developer fresher with hands-on
          training in Java, Spring Boot, JavaScript, React.js, HTML, CSS, and
          MySQL. Experienced in developing full-stack web applications through
          real-time projects. Quick learner with strong problem-solving skills
          and a team-oriented mindset, eager to contribute to real-world
          software development.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex justify-center gap-4">
          <a href="#projects" className="btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
}
