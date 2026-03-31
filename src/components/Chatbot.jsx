import { useState, useRef, useEffect } from "react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi 👋 I'm Ayush's AI Assistant. Ask me anything!", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Scroll function
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // 🔥 FINAL LOGIC
  const getReply = (msg) => {
    msg = msg.toLowerCase().trim();

    // ABOUT
    if (msg.includes("about") || msg.includes("who")) {
      scrollToSection("about");
      return "Hi, I'm Ayush Bhardwaj 👋\nA Java Full Stack Developer skilled in React, Spring Boot, and MySQL.\nScroll down to explore more 👇";
    }

    // RESUME
    if (msg.includes("resume")) {
      scrollToSection("resume");
      return "Please scroll down 👇 to the Resume section and choose View or Download option 📄";
    }

    // SKILLS
    if (msg.includes("skill")) {
      scrollToSection("skills");
      return "Here are my skills 👨‍💻";
    }

    // PROJECTS
    if (msg.includes("project")) {
      scrollToSection("projects");
      return "Taking you to my projects 🚀";
    }

    // CONTACT
    if (msg.includes("contact") || msg.includes("hire")) {
      scrollToSection("contact");
      return "You can contact me here 📞";
    }

    // EDUCATION
    if (msg.includes("education")) {
      return "BCA from Chandigarh University (2021–2024)";
    }

    // DEFAULT
    return "I can guide you through my portfolio 😊\nTry: about, skills, projects, resume, or contact 👆";
  };

  // Send message
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    const botMsg = { text: getReply(input), sender: "bot" };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  // Quick buttons
  const handleQuick = (text) => {
    setInput(text);
    setTimeout(() => {
      const userMsg = { text, sender: "user" };
      const botMsg = { text: getReply(text), sender: "bot" };
      setMessages((prev) => [...prev, userMsg, botMsg]);
      setInput("");
    }, 100);
  };

  return (
    <>
      {/* Floating Button */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-5 bg-blue-600 text-white p-4 rounded-full cursor-pointer shadow-lg z-50"
      >
        💬
      </div>

      {/* Chatbox */}
      {isOpen && (
        <div className="fixed bottom-20 right-5 w-80 bg-white rounded-xl shadow-xl flex flex-col z-50">

          {/* Header */}
          <div className="bg-blue-600 text-white p-3 rounded-t-xl">
            AI Portfolio Assistant
          </div>

          {/* Quick Buttons */}
          <div className="flex flex-wrap gap-2 p-2 border-b">
            <button onClick={() => handleQuick("about")} className="text-xs bg-blue-200 text-black px-2 py-1 rounded">About</button>
            <button onClick={() => handleQuick("skills")} className="text-xs bg-blue-200 text-black px-2 py-1 rounded">Skills</button>
            <button onClick={() => handleQuick("projects")} className="text-xs bg-blue-200 text-black px-2 py-1 rounded">Projects</button>
            <button onClick={() => handleQuick("resume")} className="text-xs bg-blue-200 text-black px-2 py-1 rounded">Resume</button>
            <button onClick={() => handleQuick("contact")} className="text-xs bg-blue-200 text-black px-2 py-1 rounded">Contact</button>
          </div>

          {/* Messages */}
          <div className="p-3 h-64 overflow-y-auto flex flex-col gap-2">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg max-w-[75%] ${
                  msg.sender === "user"
                    ? "bg-blue-100 text-black self-end"
                    : "bg-gray-100 text-black"
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef}></div>
          </div>

          {/* Input */}
          <div className="flex border-t">
            <input
              className="flex-1 p-2 outline-none text-black"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white px-4"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}