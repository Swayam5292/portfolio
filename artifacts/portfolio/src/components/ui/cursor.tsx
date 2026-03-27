import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  /* Dot — snappy */
  const dotX = useSpring(cursorX, { stiffness: 800, damping: 40, mass: 0.4 });
  const dotY = useSpring(cursorY, { stiffness: 800, damping: 40, mass: 0.4 });

  /* Glow — lazy lag for depth */
  const glowX = useSpring(cursorX, { stiffness: 60, damping: 18, mass: 2 });
  const glowY = useSpring(cursorY, { stiffness: 60, damping: 18, mass: 2 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setIsHovering(!!(t.closest("a, button, input, textarea, [role='button']")));
    };
    const onDown = () => setIsClicking(true);
    const onUp   = () => setIsClicking(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup",   onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup",   onUp);
    };
  }, [cursorX, cursorY]);

  /* Hide on touch devices */
  return (
    <div className="hidden md:block pointer-events-none select-none">

      {/* ── Ambient glow — large, soft, lags behind ── */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9990]"
        style={{ x: glowX, y: glowY }}
      >
        <motion.div
          className="rounded-full"
          animate={{
            width:   isHovering ? 220 : 180,
            height:  isHovering ? 220 : 180,
            opacity: isHovering ? 0.28 : 0.14,
            background: isHovering
              ? "radial-gradient(circle, rgba(168,85,247,0.7) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(34,211,238,0.6) 0%, transparent 70%)",
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          style={{ marginLeft: -90, marginTop: -90, filter: "blur(2px)" }}
        />
      </motion.div>

      {/* ── Core glowing dot ── */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: dotX, y: dotY }}
      >
        <motion.div
          className="rounded-full"
          animate={{
            width:  isClicking ? 22 : isHovering ? 14 : 12,
            height: isClicking ? 22 : isHovering ? 14 : 12,
            background: isClicking
              ? "radial-gradient(circle, #ffffff, #22d3ee)"
              : isHovering
              ? "radial-gradient(circle, #d8b4fe, #a855f7)"
              : "radial-gradient(circle, #67e8f9, #22d3ee)",
            boxShadow: isClicking
              ? "0 0 0 3px rgba(255,255,255,0.3), 0 0 18px 4px rgba(255,255,255,0.7), 0 0 40px 8px rgba(34,211,238,0.5)"
              : isHovering
              ? "0 0 0 3px rgba(168,85,247,0.25), 0 0 16px 4px rgba(168,85,247,0.7), 0 0 36px 8px rgba(168,85,247,0.3)"
              : "0 0 0 2px rgba(34,211,238,0.15), 0 0 12px 3px rgba(34,211,238,0.6), 0 0 28px 6px rgba(34,211,238,0.2)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          style={{ marginLeft: -6, marginTop: -6 }}
        />
      </motion.div>

    </div>
  );
}
