
import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = {
    damping: 20,
    stiffness: 300,
    mass: 0.5,
  };

  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="hidden md:block fixed top-0 left-0
      w-8 h-8 rounded-full border border-purple-400
      pointer-events-none z-[9999]
      shadow-[0_0_20px_rgba(168,85,247,0.5)]"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <div className="absolute inset-2 rounded-full
        bg-purple-400/50 blur-sm"
      />
    </motion.div>
  );
}

export default CustomCursor;
