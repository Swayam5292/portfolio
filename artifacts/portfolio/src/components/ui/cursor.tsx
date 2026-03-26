import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);
  const trailIdRef = useRef(0);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { stiffness: 700, damping: 35, mass: 0.5 };
  const dotX = useSpring(cursorX, springConfig);
  const dotY = useSpring(cursorY, springConfig);

  const ringX = useSpring(cursorX, { stiffness: 200, damping: 25, mass: 1 });
  const ringY = useSpring(cursorY, { stiffness: 200, damping: 25, mass: 1 });

  const glowX = useSpring(cursorX, { stiffness: 80, damping: 20, mass: 2 });
  const glowY = useSpring(cursorY, { stiffness: 80, damping: 20, mass: 2 });

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const id = ++trailIdRef.current;
      setTrail(prev => [...prev.slice(-8), { x: e.clientX, y: e.clientY, id }]);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(
        !!(target.closest("a") || target.closest("button") || target.closest("input") || target.closest("textarea"))
      );
    };

    const handleDown = () => setIsClicking(true);
    const handleUp = () => setIsClicking(false);

    window.addEventListener("mousemove", updateMouse);
    window.addEventListener("mouseover", handleOver);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", updateMouse);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, []);

  return (
    <div className="hidden md:block pointer-events-none">
      {/* Comet trail particles */}
      {trail.map((point, i) => {
        const opacity = (i + 1) / trail.length;
        const scale = opacity * 0.6;
        return (
          <motion.div
            key={point.id}
            className="fixed top-0 left-0 rounded-full pointer-events-none z-[9994]"
            style={{
              x: point.x - 3,
              y: point.y - 3,
              width: 6,
              height: 6,
              opacity: opacity * 0.5,
              scale,
              background: `hsl(${180 + i * 10}, 100%, 60%)`,
              filter: "blur(1px)",
            }}
          />
        );
      })}

      {/* Outer spinning ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9996]"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          animate={{
            width: isHovering ? 60 : isClicking ? 20 : 40,
            height: isHovering ? 60 : isClicking ? 20 : 40,
            rotate: 360,
            borderColor: isHovering ? "rgba(168,85,247,0.8)" : "rgba(34,211,238,0.6)",
          }}
          transition={{
            width: { type: "spring", stiffness: 300, damping: 20 },
            height: { type: "spring", stiffness: 300, damping: 20 },
            rotate: { duration: 3, repeat: Infinity, ease: "linear" },
            borderColor: { duration: 0.3 },
          }}
          className="rounded-full border-2 border-dashed"
          style={{ marginLeft: -20, marginTop: -20 }}
        />
      </motion.div>

      {/* Inner solid dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{ x: dotX, y: dotY }}
      >
        <motion.div
          animate={{
            width: isClicking ? 20 : isHovering ? 8 : 10,
            height: isClicking ? 20 : isHovering ? 8 : 10,
            background: isHovering
              ? "radial-gradient(circle, #a855f7, #7c3aed)"
              : isClicking
              ? "radial-gradient(circle, #fff, #22d3ee)"
              : "radial-gradient(circle, #22d3ee, #3b82f6)",
            boxShadow: isHovering
              ? "0 0 15px rgba(168,85,247,0.9), 0 0 30px rgba(168,85,247,0.4)"
              : isClicking
              ? "0 0 20px rgba(255,255,255,1), 0 0 40px rgba(34,211,238,0.8)"
              : "0 0 10px rgba(34,211,238,0.8), 0 0 20px rgba(34,211,238,0.3)",
          }}
          transition={{ type: "spring", stiffness: 500, damping: 25 }}
          className="rounded-full"
          style={{ marginLeft: -5, marginTop: -5 }}
        />
      </motion.div>

      {/* Large ambient glow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9993]"
        style={{ x: glowX, y: glowY }}
      >
        <motion.div
          animate={{
            opacity: isHovering ? 0.3 : 0.12,
            scale: isHovering ? 1.4 : 1,
            background: isHovering
              ? "radial-gradient(circle, rgba(168,85,247,0.5), transparent 70%)"
              : "radial-gradient(circle, rgba(34,211,238,0.4), transparent 70%)",
          }}
          transition={{ duration: 0.4 }}
          className="w-48 h-48 rounded-full blur-2xl"
          style={{ marginLeft: -96, marginTop: -96 }}
        />
      </motion.div>
    </div>
  );
}
