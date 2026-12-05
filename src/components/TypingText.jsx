
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const roles = [
  "Full Stack Developer",
  "React.js Developer",
  "Frontend Developer",
  "MERN Stack Developer",
];

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    let delay = deleting ? 45 : 90;

    if (!deleting && text === currentRole) {
      delay = 1500;
    }

    if (deleting && text === "") {
      delay = 400;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === currentRole) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else if (deleting) {
        setText(currentRole.substring(0, text.length - 1));
      } else {
        setText(currentRole.substring(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-4xl md:text-4xl
      text-gray-400 font-medium mt-1.5 sm:mt-6
      min-h-[40px] sm:min-h-[48px]"
    >
      {text}
      <span className="text-purple-500 animate-pulse">
        |
      </span>
    </motion.h2>
  );
}

export default TypingText;
