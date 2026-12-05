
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
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#080808] px-5 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Background purple glow */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.12, 0.24, 0.12],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 -right-32 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] rounded-full bg-purple-600 blur-[100px] sm:blur-[130px] pointer-events-none"
      />

      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -35, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 -left-32 h-[280px] w-[280px] sm:h-[450px] sm:w-[450px] rounded-full bg-indigo-600/20 blur-[100px] sm:blur-[120px] pointer-events-none"
      />

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      {/* Main layout */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1450px] flex-col justify-center gap-3 pt-14 pb-18 sm:gap-6 sm:pt-20 lg:flex-row lg:items-center lg:gap-6 lg:pt-24 lg:pb-20">

        {/* MOBILE / TABLET: Workspace on top */}
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 1.1,
            delay: 0.2,
            ease: "easeOut",
          }}
          className="relative order-1 flex w-full items-center justify-center lg:order-2 lg:w-[48%] xl:w-[50%]"
        >
          {/* Workspace animation container */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-[190px] w-full max-w-[300px] items-center justify-center min-[420px]:h-[220px] min-[420px]:max-w-[340px] sm:h-[300px] sm:max-w-[440px] md:h-[350px] md:max-w-[500px] lg:h-[480px] lg:max-w-[560px]"
          >
            {/* Orbit ring 1 */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[5%] rounded-full border border-purple-400/20"
            />

            {/* Orbit ring 2 */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[15%] rounded-full border border-dashed border-purple-400/20"
            />

            {/* Center glow */}
            <div className="absolute inset-[20%] rounded-full bg-purple-600/15 blur-[65px] sm:blur-[80px]" />

            {/* Developer workspace */}
            <div className="relative z-10 flex h-full w-full items-center justify-center">
              <div className="origin-center scale-[0.36] min-[420px]:scale-[0.42] sm:scale-[0.58] md:scale-[0.68] lg:scale-[0.85] xl:scale-100">
                <DeveloperWorkspace />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* HERO CONTENT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 order-2 w-full lg:order-1 lg:w-[52%] xl:w-[50%]"
        >
          {/* Availability */}
          <motion.div
            variants={itemVariants}
            className="mb-2 sm:mb-7 flex items-center gap-2 sm:gap-3"
          >
            <span className="relative flex h-2 w-2 sm:h-3 sm:w-3 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative h-2 w-2 sm:h-3 sm:w-3 rounded-full bg-green-400" />
            </span>

            <p className="text-[5px] uppercase tracking-[2px] text-gray-400 sm:text-sm sm:tracking-[3px]">
              Available for opportunities
            </p>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants}>
            <h1 className="text-[20px] min-[420px]:text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-bold leading-[1.12] tracking-tight">
              Hi, I'm
              <br />

              <motion.span
                animate={{
                  backgroundPosition: [
                    "0% 50%",
                    "100% 50%",
                    "0% 50%",
                  ],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="inline-block bg-gradient-to-r from-white via-purple-300 to-purple-600 bg-[length:200%_auto] bg-clip-text text-transparent"
              >
                Kaif Guchiya.
              </motion.span>
            </h1>
          </motion.div>

          {/* Typing text */}
          <motion.div
            variants={itemVariants}
            className="mt-1 sm:mt-3 text-base sm:text-xl md:text-2xl"
          >
            <TypingText />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-1 sm:mt-4 max-w-xl text-xs leading-[1.5] text-gray-400 sm:text-base sm:leading-8 md:text-lg"
          >
            I build modern, responsive and interactive web
            applications using React.js, Node.js and MongoDB.
            Turning ideas into digital experiences.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-2.5 sm:mt-4 sm:mt-8 flex flex-wrap items-center gap-2 sm:gap-5"
          >
            <motion.a
              href="#projects"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 30px rgba(124,58,237,0.5)",
              }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-1.5 rounded-full bg-purple-600 px-3 py-2 text-[10px] transition-colors hover:bg-purple-500 min-[420px]:px-4 min-[420px]:py-2.5 min-[420px]:text-xs sm:gap-3 sm:px-7 sm:py-4 sm:text-base"
            >
              View My Work

              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-5 sm:w-5"
              />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{
                scale: 1.05,
                borderColor: "rgba(168,85,247,0.8)",
              }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-2 text-[10px] text-white transition-colors hover:text-purple-300 min-[420px]:px-4 min-[420px]:py-2.5 min-[420px]:text-xs sm:gap-3 sm:px-7 sm:py-4 sm:text-base"
            >
              <Sparkles size={13} className="sm:h-[17px] sm:w-[17px]" />
              Contact Me
            </motion.a>
          </motion.div>

          {/* Creative label */}
          <motion.p
            variants={itemVariants}
            className="mt-2.5 sm:mt-5 text-[9px] uppercase tracking-[2px] text-gray-600 sm:mt-10 sm:text-xs sm:tracking-[3px]"
          >
            Design · Develop · Create
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-gray-500 sm:bottom-7 sm:gap-2"
      >
        <span className="text-[8px] uppercase tracking-widest sm:text-xs">
          Scroll to explore
        </span>

        <ArrowDown size={16} className="sm:h-[18px] sm:w-[18px]" />
      </motion.a>
    </section>
  );
}

export default Hero;
