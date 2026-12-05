
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Palette,
  Image,
} from "lucide-react";

const skills = [
  {
    icon: Monitor,
    title: "Frontend Development",
    description:
      "Building responsive and modern websites using HTML, CSS, JavaScript, React.js and Tailwind CSS.",
    tools: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    icon: Code2,
    title: "Backend Development",
    description:
      "Learning to build server-side applications and REST APIs using Node.js and Express.js.",
    tools: ["Node.js", "Express.js", "REST API"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Designing clean, attractive and user-friendly interfaces with a focus on usability and user experience.",
    tools: ["Figma", "Wireframing", "Prototyping"],
  },
  {
    icon: Image,
    title: "Graphic Design",
    description:
      "Exploring graphic design and visual editing to create attractive digital experiences.",
    tools: ["Photoshop (Basic)"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-[#080808] px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24 lg:px-16 lg:py-28"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute left-0 top-20 h-56 w-56 rounded-full bg-purple-600/10 blur-[100px] sm:h-72 sm:w-72 sm:blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-indigo-600/10 blur-[100px] sm:h-72 sm:w-72 sm:blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-purple-400 sm:mb-4 sm:text-sm sm:tracking-[0.3em]">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white min-[420px]:text-4xl sm:text-5xl md:text-6xl">
            About <span className="text-purple-500">Me.</span>
          </h2>
        </motion.div>

        {/* About content */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 sm:mt-12 sm:gap-12 lg:grid-cols-2 lg:gap-12">

          {/* Left side content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="min-w-0"
          >
            <h3 className="mb-5 text-xl font-semibold leading-snug text-white sm:mb-6 sm:text-2xl md:text-3xl">
              Turning creative ideas into{" "}
              <span className="text-purple-400">
                digital experiences.
              </span>
            </h3>

            <p className="text-sm leading-7 text-gray-400 sm:text-base sm:leading-8 md:text-lg">
              I'm Kaif Guchiya, an aspiring Web Developer and
              UI/UX Designer passionate about creating modern,
              responsive and user-friendly digital experiences.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-500 sm:mt-5 sm:text-base sm:leading-8 md:text-lg">
              I work with frontend technologies like HTML, CSS,
              JavaScript and React.js. I also have knowledge of
              backend technologies including Node.js, Express.js
              and MongoDB.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-500 sm:mt-5 sm:text-base sm:leading-8 md:text-lg">
              Alongside development, I enjoy designing interfaces
              using Figma and have basic knowledge of Adobe
              Photoshop. I'm continuously learning and improving
              my skills to create better digital products.
            </p>

            {/* Design and development tags */}
            <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
              <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-2 text-xs text-purple-300 sm:px-4 sm:text-sm">
                Web Development
              </span>

              <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-2 text-xs text-purple-300 sm:px-4 sm:text-sm">
                UI/UX Design
              </span>

              <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-2 text-xs text-purple-300 sm:px-4 sm:text-sm">
                Creative Thinking
              </span>
            </div>
          </motion.div>

          {/* Right side visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex min-h-[280px] items-center justify-center sm:min-h-[350px]"
          >
            <div className="absolute h-48 w-48 rounded-full bg-purple-600/20 blur-[80px] sm:h-64 sm:w-64 sm:blur-[100px]" />

            <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:rounded-3xl sm:p-7 md:p-8">

              {/* Card heading */}
              <div className="mb-6 flex items-center gap-3 sm:mb-8">
                <div className="h-2.5 w-2.5 rounded-full bg-purple-500 animate-pulse sm:h-3 sm:w-3" />

                <p className="text-xs uppercase tracking-widest text-gray-400 sm:text-sm">
                  My Creative Space
                </p>
              </div>

              {/* Creative cards */}
              <div className="grid grid-cols-2 gap-3 sm:gap-5">

                <div className="rounded-xl border border-purple-500/20 bg-purple-500/10 p-3 sm:rounded-2xl sm:p-6">
                  <Code2 className="mb-3 text-purple-400 sm:mb-4" size={26} />

                  <h4 className="text-sm font-semibold text-white sm:text-base">
                    Development
                  </h4>

                  <p className="mt-1.5 text-xs leading-5 text-gray-500 sm:mt-2 sm:text-sm">
                    Building websites
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3 sm:rounded-2xl sm:p-6">
                  <Palette className="mb-3 text-indigo-400 sm:mb-4" size={26} />

                  <h4 className="text-sm font-semibold text-white sm:text-base">
                    UI/UX Design
                  </h4>

                  <p className="mt-1.5 text-xs leading-5 text-gray-500 sm:mt-2 sm:text-sm">
                    Designing interfaces
                  </p>
                </div>

                <div className="col-span-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:rounded-2xl sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-white sm:text-base">
                        Always Learning
                      </h4>

                      <p className="mt-1.5 text-xs text-gray-500 sm:mt-2 sm:text-sm">
                        Growing with every project.
                      </p>
                    </div>

                    <Palette className="shrink-0 text-purple-400" size={27} />
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8 mt-20 sm:mb-10 sm:mt-28"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-purple-400 sm:mb-4 sm:text-sm sm:tracking-[0.3em]">
            What I can do
          </p>

          <h3 className="text-2xl font-bold leading-tight text-white min-[420px]:text-3xl sm:text-4xl">
            My Skills &{" "}
            <span className="text-purple-500">
              Expertise.
            </span>
          </h3>
        </motion.div>

        {/* Skill cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2"
        >
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.title}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-purple-500/50 hover:bg-purple-500/[0.04] sm:p-7 md:p-8"
              >
                {/* Icon */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 transition-colors group-hover:bg-purple-500/20 sm:mb-6 sm:h-14 sm:w-14">
                  <Icon size={25} className="text-purple-400 sm:h-7 sm:w-7" />
                </div>

                {/* Title */}
                <h4 className="mb-2 text-lg font-semibold text-white sm:mb-3 sm:text-xl">
                  {skill.title}
                </h4>

                {/* Description */}
                <p className="text-sm leading-6 text-gray-400 sm:text-base sm:leading-7">
                  {skill.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                  {skill.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] text-gray-300 sm:px-3 sm:py-2 sm:text-xs"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default About;
