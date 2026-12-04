
import { motion } from "framer-motion";
import DeveloperWorkspace from "../components/DeveloperWorkspace";
import TypingText from "../components/TypingText";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center bg-[#080808] px-6 md:px-16"
    >
      {/* Animated background glow */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.12, 0.25, 0.12],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600 blur-[150px] pointer-events-none"
      />

      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-20%] left-[-10%] w-[450px] h-[450px] rounded-full bg-indigo-600/20 blur-[130px] pointer-events-none"
      />

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      {/* 3D Object */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{
          duration: 1.5,
          ease: "easeOut",
        }}
        className="absolute right-[-100px] md:right-[3%] top-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[580px] md:h-[580px] z-0 pointer-events-none md:pointer-events-auto"
      >
        {/* Orbit rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-[5%] rounded-full border border-purple-400/20"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-[15%] rounded-full border border-dashed border-purple-400/20"
        />

        {/* Orbit glow */}
        <div className="absolute inset-[20%] rounded-full bg-purple-600/10 blur-[80px]" />

       <DeveloperWorkspace />
      </motion.div>

      {/* Hero content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl pt-20"
      >
        {/* Availability */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-3 mb-8"
        >
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />
          </span>

          <p className="text-gray-400 text-xs md:text-sm tracking-[3px] uppercase">
            Available for opportunities
          </p>
        </motion.div>

        {/* Main heading */}
        <motion.div variants={itemVariants}>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[1.1]">
            Hi, I'm

            <br />

            <motion.span
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
              className="bg-gradient-to-r from-white via-purple-300 to-purple-600 bg-[length:200%_auto] bg-clip-text text-transparent"
            >
              Kaif Guchiya.
            </motion.span>
          </h1>
        </motion.div>

        {/* Typing animation */}
        <motion.div variants={itemVariants}>
          <TypingText />
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="max-w-xl text-gray-400 text-base md:text-lg leading-8 mt-6"
        >
          I build modern, responsive and interactive web
          applications using React.js, Node.js and MongoDB.
          Turning ideas into digital experiences.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-5 mt-10"
        >
          <motion.a
            href="#projects"
            whileHover={{
              scale: 1.06,
              boxShadow: "0px 0px 30px rgba(124,58,237,0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-3 px-7 py-4 rounded-full bg-purple-600 hover:bg-purple-500 transition-colors"
          >
            View My Work

            <ArrowUpRight
              size={20}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{
              scale: 1.06,
              borderColor: "rgba(168,85,247,0.8)",
            }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-7 py-4 rounded-full border border-white/20 text-white hover:text-purple-300 transition-colors"
          >
            <Sparkles size={17} />
            Contact Me
          </motion.a>
        </motion.div>

        {/* Small creative label */}
        <motion.p
          variants={itemVariants}
          className="text-gray-600 text-xs tracking-[3px] uppercase mt-12"
        >
          Design · Develop · Create
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs tracking-widest uppercase">
          Scroll to explore
        </span>

        <ArrowDown size={18} />
      </motion.a>
    </section>
  );
}

export default Hero;
