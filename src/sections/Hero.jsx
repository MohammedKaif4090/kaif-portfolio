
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
        className="pointer-events-none absolute -right-32 -top-32 h-[300px] w-[300px] rounded-full bg-purple-600 blur-[100px] sm:h-[500px] sm:w-[500px] sm:blur-[130px]"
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
        className="pointer-events-none absolute -bottom-40 -left-32 h-[280px] w-[280px] rounded-full bg-indigo-600/20 blur-[100px] sm:h-[450px] sm:w-[450px] sm:blur-[120px]"
      />

      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      {/* Main layout */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1450px] flex-col justify-center gap-3 pt-14 pb-20 sm:gap-6 sm:pt-20 lg:flex-row lg:items-center lg:gap-6 lg:pt-24 lg:pb-20">

        {/* DEVELOPER WORKSPACE */}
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
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-[240px] w-full max-w-[340px] items-center justify-center min-[420px]:h-[280px] min-[420px]:max-w-[380px] sm:h-[360px] sm:max-w-[480px] md:h-[420px] md:max-w-[540px] lg:h-[480px] lg:max-w-[620px]"
          >
            {/* Orbit ring 1 */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-purple-400/20"
            />

            {/* Orbit ring 2 */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[5%] rounded-full border border-dashed border-purple-400/20"
            />

            {/* Center glow */}
            <div className="absolute inset-[20%] rounded-full bg-purple-600/15 blur-[15px] sm:blur-[80px]" />

            {/* Developer workspace */}
            <div className="relative z-10 flex h-full w-full items-center justify-center">
              <div className="origin-center scale-[0.65] min-[420px]:scale-[0.75] sm:scale-[0.85] md:scale-[0.90] lg:scale-[0.85] xl:scale-100">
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
            className="mb-3 flex items-center gap-2 sm:mb-5 lg:mb-6"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative h-full w-full rounded-full bg-green-400" />
            </span>

            <p className="text-[10px] font-medium uppercase tracking-[1.5px] text-gray-400 min-[420px]:text-xs sm:text-sm sm:tracking-[2.5px]">
              Available for opportunities
            </p>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants}>
            <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-1.5px] min-[420px]:text-5xl sm:text-6xl md:text-7xl lg:text-[64px] xl:text-[76px] 2xl:text-[88px]">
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
            className="mt-2 min-w-0 text-[13px] leading-relaxed min-[375px]:text-sm min-[420px]:text-base sm:mt-3 sm:text-xl md:text-2xl lg:text-[23px] xl:text-2xl"
            >
            <TypingText />
            </motion.div>


          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-3 max-w-xl text-[13px] leading-[1.7] text-gray-400 min-[420px]:text-sm sm:mt-4 sm:text-base sm:leading-8 md:text-[17px] lg:text-base xl:text-lg"
          >
            I build modern, responsive and interactive web
            applications using React.js, Node.js and MongoDB.
            Turning ideas into digital experiences.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-5 lg:mt-8"
          >
            <motion.a
              href="#projects"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 30px rgba(124,58,237,0.5)",
              }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 rounded-full bg-purple-600 px-5 py-3 text-xs font-medium transition-colors hover:bg-purple-500 min-[420px]:text-sm sm:gap-3 sm:px-8 sm:py-4 sm:text-base"
            >
              View My Work

              <ArrowUpRight
                size={18}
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
              className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-medium text-white transition-colors hover:text-purple-300 min-[420px]:text-sm sm:gap-3 sm:px-8 sm:py-4 sm:text-base"
            >
              <Sparkles size={17} className="sm:h-[19px] sm:w-[19px]" />
              Contact Me
            </motion.a>
          </motion.div>

          {/* Creative label */}
          <motion.p
            variants={itemVariants}
            className="mt-4 text-center text-[9px] font-medium uppercase tracking-[2px] text-gray-600 min-[420px]:text-[10px] sm:mt-8 sm:text-xs sm:tracking-[3px] lg:text-left"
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
        <span className="text-[9px] uppercase tracking-widest sm:text-xs">
          Scroll to explore
        </span>

        <ArrowDown size={16} className="sm:h-[18px] sm:w-[18px]" />
      </motion.a>
    </section>
  );
}

export default Hero;
