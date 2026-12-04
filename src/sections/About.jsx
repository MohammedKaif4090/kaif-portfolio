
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
  },
};

function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen px-6 md:px-16 py-28 bg-[#080808] overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-4">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-white">
            About <span className="text-purple-500">Me.</span>
          </h2>
        </motion.div>

        {/* About content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-white mb-6">
              Turning creative ideas into{" "}
              <span className="text-purple-400">
                digital experiences.
              </span>
            </h3>

            <p className="text-gray-400 text-lg leading-8">
              I'm Kaif Guchiya, an aspiring Web Developer and
              UI/UX Designer passionate about creating modern,
              responsive and user-friendly digital experiences.
            </p>

            <p className="text-gray-500 text-lg leading-8 mt-5">
              I work with frontend technologies like HTML, CSS,
              JavaScript and React.js. I also have knowledge of
              backend technologies including Node.js, Express.js
              and MongoDB.
            </p>

            <p className="text-gray-500 text-lg leading-8 mt-5">
              Alongside development, I enjoy designing interfaces
              using Figma and have basic knowledge of Adobe
              Photoshop. I'm continuously learning and improving
              my skills to create better digital products.
            </p>

            {/* Design and development tags */}
            <div className="flex flex-wrap gap-3 mt-8">
              <span className="px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm">
                Web Development
              </span>

              <span className="px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm">
                UI/UX Design
              </span>

              <span className="px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm">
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
            className="relative flex justify-center items-center min-h-[350px]"
          >
            <div className="absolute w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full" />

            <div className="relative w-full max-w-md p-8 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl">

              <div className="flex items-center gap-3 mb-8">
                <div className="w-3 h-3 rounded-full bg-purple-500 animate-pulse" />
                <p className="text-gray-400 text-sm tracking-widest uppercase">
                  My Creative Space
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5">

                <div className="p-6 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                  <Code2 className="text-purple-400 mb-4" size={30} />
                  <h4 className="text-white font-semibold">
                    Development
                  </h4>
                  <p className="text-gray-500 text-sm mt-2">
                    Building websites
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
                 <Palette className="text-indigo-400 mb-4" size={30} />
                  <h4 className="text-white font-semibold">
                    UI/UX Design
                  </h4>
                  <p className="text-gray-500 text-sm mt-2">
                    Designing interfaces
                  </p>
                </div>

                <div className="col-span-2 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold">
                        Always Learning
                      </h4>
                      <p className="text-gray-500 text-sm mt-2">
                        Growing with every project.
                      </p>
                    </div>

                    <Palette className="text-purple-400" size={32} />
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
          className="mt-28 mb-10"
        >
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-4">
            What I can do
          </p>

          <h3 className="text-3xl md:text-4xl font-bold text-white">
            My Skills & <span className="text-purple-500">Expertise.</span>
          </h3>
        </motion.div>

        {/* Skill cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.title}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group p-8 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-purple-500/50 hover:bg-purple-500/[0.04] transition-colors duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                  <Icon size={28} className="text-purple-400" />
                </div>

                <h4 className="text-xl font-semibold text-white mb-3">
                  {skill.title}
                </h4>

                <p className="text-gray-400 leading-7">
                  {skill.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {skill.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-300"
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
