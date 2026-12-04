
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

const codeLines = [
  { number: "01", text: "const developer = {", color: "text-purple-300" },
  { number: "02", text: '  name: "Kaif Guchiya",', color: "text-green-300" },
  { number: "03", text: '  role: "Full Stack Developer",', color: "text-green-300" },
  { number: "04", text: '  skills: ["React", "Node.js"],', color: "text-yellow-200" },
  { number: "05", text: "  creative: true,", color: "text-blue-300" },
  { number: "06", text: "};", color: "text-purple-300" },
];

function DeveloperWorkspace() {
  const rotateX = useSpring(useMotionValue(0), {
    stiffness: 80,
    damping: 20,
  });

  const rotateY = useSpring(useMotionValue(0), {
    stiffness: 80,
    damping: 20,
  });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - y) * 12);
    rotateY.set((x - 0.5) * 14);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      className="relative w-[560px] h-[460px] scale-[0.62] md:scale-100 origin-center"
      style={{ perspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full"
      >
        {/* Background purple glow */}
        <div className="absolute inset-20 rounded-full bg-purple-600/20 blur-[100px]" />

        {/* Main Code Editor */}
        <motion.div
          animate={{ y: [0, -9, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-16 left-8 w-[390px] rounded-2xl overflow-hidden border border-purple-400/30 bg-[#100d19]/95 shadow-[0_0_50px_rgba(147,51,234,0.15)] backdrop-blur-xl"
          style={{ transform: "translateZ(45px)" }}
        >
          {/* Editor Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.03]">
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
            </div>

            <span className="text-xs text-gray-400">
              portfolio.jsx
            </span>

            <span className="text-xs text-purple-400">
              React
            </span>
          </div>

          {/* Code */}
          <div className="p-5 space-y-3 font-mono text-[13px]">
            {codeLines.map((line) => (
              <div key={line.number} className="flex gap-5">
                <span className="text-gray-600">
                  {line.number}
                </span>

                <span className={line.color}>
                  {line.text}
                </span>
              </div>
            ))}

            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-2 h-4 bg-purple-400 ml-10"
            />
          </div>

          {/* Editor Footer */}
          <div className="flex justify-between px-5 py-3 border-t border-white/10 text-[10px] text-gray-500">
            <span>JavaScript</span>
            <span>UTF-8</span>
            <span className="text-green-400">● Ready</span>
          </div>
        </motion.div>

        {/* Floating Design Preview */}
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [2, 0, 2] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-0 top-0 w-[205px] p-3 rounded-2xl border border-purple-400/30 bg-[#171020]/95 shadow-[0_0_40px_rgba(147,51,234,0.2)] backdrop-blur-xl"
          style={{ transform: "translateZ(85px)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-gray-300">
              Design Preview
            </span>
            <span className="text-purple-400 text-xs">
              ✦ UI
            </span>
          </div>

          <div className="h-[115px] rounded-xl bg-gradient-to-br from-purple-600 via-violet-800 to-[#100d19] p-3 overflow-hidden">
            <div className="w-12 h-2 rounded-full bg-white/70 mb-3" />
            <div className="w-24 h-3 rounded bg-white/90 mb-2" />
            <div className="w-16 h-2 rounded bg-white/40 mb-4" />

            <div className="flex gap-2">
              <div className="w-14 h-10 rounded-lg bg-white/20" />
              <div className="flex-1 h-10 rounded-lg bg-purple-300/30" />
            </div>
          </div>

          <div className="flex gap-2 mt-3">
            <span className="w-4 h-4 rounded-full bg-purple-400" />
            <span className="w-4 h-4 rounded-full bg-violet-600" />
            <span className="w-4 h-4 rounded-full bg-fuchsia-300" />
            <span className="text-[10px] text-gray-500 ml-auto">
              Colors
            </span>
          </div>
        </motion.div>

        {/* Terminal Panel */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-5 left-0 w-[290px] rounded-xl border border-purple-400/25 bg-[#0d0b14]/95 shadow-[0_0_35px_rgba(147,51,234,0.12)] backdrop-blur-xl overflow-hidden"
          style={{ transform: "translateZ(100px)" }}
        >
          <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
            <span className="text-purple-400 text-sm">⌘</span>
            <span className="text-xs text-gray-400">
              Terminal
            </span>
          </div>

          <div className="p-4 font-mono text-[11px] space-y-3">
            <p className="text-gray-400">
              <span className="text-green-400">kaif@portfolio</span>
              :~$ npm run dev
            </p>

            <p className="text-purple-300">
              Starting development server...
            </p>

            <p className="text-green-400">
              ✓ Ready in 320ms
            </p>

            <p className="text-gray-500">
              Local: localhost:5173
            </p>
          </div>
        </motion.div>

        {/* Floating Status Badge */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-4 bottom-8 px-4 py-3 rounded-xl border border-purple-400/30 bg-[#171020]/95 backdrop-blur-xl shadow-lg"
          style={{ transform: "translateZ(130px)" }}
        >
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

            <div>
              <p className="text-white text-xs font-medium">
                System Online
              </p>
              <p className="text-gray-500 text-[10px]">
                Building something great
              </p>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}

export default DeveloperWorkspace;
