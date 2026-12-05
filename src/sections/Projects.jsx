
import { motion } from "framer-motion";
import {
  ShoppingBag,
  ShoppingBasket,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "MK Collection",
    category: "E-Commerce Website",
    description:
      "An online shopping website built to provide customers with a convenient shopping experience and a modern interface.",
    technologies: ["React.js", "JavaScript", "CSS"],
    icon: ShoppingBag,
    type: "Web Development",
    liveLink: "https://mk-collection.onrender.com/",
  },
  {
    number: "02",
    title: "MK Grocery",
    category: "Online Grocery Website",
    description:
      "An online grocery shopping platform designed to make browsing and shopping for everyday grocery products easier.",
    technologies: ["React.js", "JavaScript", "CSS"],
    icon: ShoppingBasket,
    type: "Web Development",
    liveLink: "https://mk-grocerry.onrender.com/",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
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

function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden bg-[#080808] px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24 lg:px-16 lg:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute right-0 top-20 h-56 w-56 rounded-full bg-purple-600/10 blur-[100px] sm:h-72 sm:w-72 sm:blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-purple-400 sm:mb-4 sm:text-sm sm:tracking-[0.3em]">
            My Recent Work
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white min-[420px]:text-4xl sm:text-5xl md:text-6xl">
            Selected{" "}
            <span className="text-purple-500">
              Projects.
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
            Here are some of my live projects where I turn ideas
            into functional and interactive web experiences.
          </p>
        </motion.div>

        {/* Project cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:gap-8 lg:mt-16 lg:grid-cols-2"
        >
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-purple-500/40 sm:rounded-3xl"
              >
                {/* Project preview */}
                <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-purple-950/60 via-[#151020] to-[#080808] sm:h-52 md:h-56">

                  {/* Glow */}
                  <div className="absolute h-36 w-36 rounded-full bg-purple-600/20 blur-[65px] transition-transform duration-700 group-hover:scale-150 sm:h-48 sm:w-48 sm:blur-[80px]" />

                  {/* Project icon */}
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 sm:h-24 sm:w-24 sm:rounded-3xl">
                    <Icon
                      size={34}
                      className="text-purple-300 sm:h-[42px] sm:w-[42px]"
                    />
                  </div>

                  {/* Project number */}
                  <span className="absolute left-4 top-4 text-xs tracking-widest text-gray-500 sm:left-6 sm:top-6 sm:text-sm">
                    PROJECT {project.number}
                  </span>

                  {/* Project type */}
                  <span className="absolute bottom-4 right-4 text-[9px] uppercase tracking-widest text-purple-300 sm:bottom-6 sm:right-6 sm:text-xs">
                    {project.type}
                  </span>
                </div>

                {/* Project details */}
                <div className="p-5 sm:p-6 md:p-7">

                  <p className="text-xs text-purple-400 sm:text-sm">
                    {project.category}
                  </p>

                  <h3 className="mt-2 text-xl font-semibold text-white sm:mt-3 sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-400 sm:mt-4 sm:text-base sm:leading-7">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] text-gray-300 sm:px-3 sm:py-2 sm:text-xs"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Live demo button */}
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-purple-500 hover:shadow-[0_0_20px_rgba(147,51,234,0.35)] sm:mt-8 sm:px-5 sm:py-3 sm:text-base"
                  >
                    Live Demo
                    <ExternalLink size={16} className="sm:h-[17px] sm:w-[17px]" />
                  </a>

                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 text-center sm:mt-20"
        >
          <p className="text-sm text-gray-400 sm:text-base md:text-lg">
            More creative ideas and projects are on the way.
          </p>

          <p className="mt-2 text-sm text-purple-400 sm:text-base">
            Always learning. Always building.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
