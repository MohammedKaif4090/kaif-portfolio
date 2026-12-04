
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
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
  },
};

function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen bg-[#080808] px-6 md:px-16 py-28 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-4">
            My Recent Work
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Selected <span className="text-purple-500">Projects.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mt-6 text-lg leading-8">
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
          className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-16"
        >
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden hover:border-purple-500/40 transition-colors duration-300"
              >
                {/* Project preview */}
                <div className="relative h-56 bg-gradient-to-br from-purple-950/60 via-[#151020] to-[#080808] flex items-center justify-center overflow-hidden">

                  <div className="absolute w-48 h-48 bg-purple-600/20 blur-[80px] rounded-full group-hover:scale-150 transition-transform duration-700" />

                  <div className="relative w-24 h-24 rounded-3xl border border-purple-400/30 bg-purple-500/10 flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                    <Icon size={42} className="text-purple-300" />
                  </div>

                  <span className="absolute top-6 left-6 text-gray-500 text-sm tracking-widest">
                    PROJECT {project.number}
                  </span>

                  <span className="absolute bottom-6 right-6 text-xs uppercase tracking-widest text-purple-300">
                    {project.type}
                  </span>
                </div>

                {/* Project details */}
                <div className="p-7">

                  <p className="text-purple-400 text-sm">
                    {project.category}
                  </p>

                  <h3 className="text-2xl font-semibold text-white mt-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 leading-7 mt-4">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="text-xs px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-300"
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
                    className="inline-flex items-center gap-2 mt-8 px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium transition-all duration-300 hover:shadow-[0_0_20px_rgba(147,51,234,0.35)]"
                  >
                    Live Demo
                    <ExternalLink size={17} />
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
          className="mt-20 text-center"
        >
          <p className="text-gray-400 text-lg">
            More creative ideas and projects are on the way.
          </p>

          <p className="text-purple-400 mt-2">
            Always learning. Always building.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
