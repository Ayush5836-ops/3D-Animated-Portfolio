import { MdEmail } from "react-icons/md";
import { FaPhoneAlt, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="section bg-primary text-center">
      <h2 className="text-3xl font-bold mb-6 text-accent">Contact Me</h2>

      <div className="flex justify-center gap-6 text-3xl">
        <a
          href="mailto:dhimanaayush024@gmail.com"
          className="text-accent hover:text-white transition"
          title="Email"
        >
          <MdEmail />
        </a>

        <a
          href="tel:+919058959255"
          className="text-accent hover:text-white transition"
          title="Call"
        >
          <FaPhoneAlt />
        </a>

        <a
          href="https://www.linkedin.com/in/ayush-bhardwaj-660129338"
          target="_blank"
          rel="noreferrer"
          className="text-accent hover:text-white transition"
          title="LinkedIn"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://www.instagram.com/ayush_bhardwaj_up12/"
          target="_blank"
          rel="noreferrer"
          className="text-accent hover:text-white transition"
          title="Instagram"
        >
          <FaInstagram />
        </a>
      </div>
    </section>
  );
}
