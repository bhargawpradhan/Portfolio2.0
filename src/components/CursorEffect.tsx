import { useEffect, useRef } from "react";

// Neon Gradient: White -> Cyan -> Blue -> Purple -> Pink -> Red -> Dark Red (40 circles for a very long tail)
const colors = [
  "#ffffff", "#e0ffff", "#b0ffff", "#80ffff", "#40ffff", 
  "#00ffff", "#00e0ff", "#00c0ff", "#00a0ff", "#0080ff", 
  "#0060ff", "#0040ff", "#0020ff", "#2000ff", "#4000ff", 
  "#6000ff", "#8000ff", "#a000ff", "#c000ff", "#e000ff", 
  "#ff00ff", "#ff00e0", "#ff00c0", "#ff00a0", "#ff0080", 
  "#ff0060", "#ff0040", "#ff0020", "#e00000", "#c00000", 
  "#a00000", "#800000", "#600000", "#400000", "#300000",
  "#200000", "#180000", "#100000", "#080000", "#040000"
];

const CursorEffect = () => {
  const circlesRef = useRef<(HTMLDivElement | null)[]>([]);
  const coords = useRef({ x: 0, y: 0 });
  const mouseStopped = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const circles = circlesRef.current;
    
    // Initialize circles with custom position properties
    circles.forEach((circle) => {
      if (circle) {
        (circle as any).x = 0;
        (circle as any).y = 0;
        circle.style.opacity = "0";
      }
    });

    let hasMoved = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMoved) {
        hasMoved = true;
        circles.forEach((circle) => {
          if (circle) circle.style.opacity = "1";
        });
        
        circles.forEach((circle) => {
          if (circle) {
            (circle as any).x = e.clientX;
            (circle as any).y = e.clientY;
          }
        });
      }

      coords.current.x = e.clientX;
      coords.current.y = e.clientY;
      mouseStopped.current = false;

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        mouseStopped.current = true;
      }, 50); // Detect stop quickly
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animateCircles = () => {
      let targetX = coords.current.x;
      let targetY = coords.current.y;

      circles.forEach((circle, index) => {
        if (!circle) return;

        // Increased from 0.45 to 0.70 when moving to drastically reduce the gap between circles.
        // Increased from 0.2 to 0.25 when stopped to slightly speed up the step-by-step collapse.
        const lerpFactor = mouseStopped.current ? 0.25 : 0.70;

        (circle as any).x += (targetX - (circle as any).x) * lerpFactor;
        (circle as any).y += (targetY - (circle as any).y) * lerpFactor;

        circle.style.left = Math.round((circle as any).x - 12) + "px";
        circle.style.top = Math.round((circle as any).y - 12) + "px";

        // Smooth scaling down for the 40-long tail
        const scale = (circles.length - index) / circles.length;
        circle.style.transform = `scale(${scale})`;

        // Fade out smoothly
        circle.style.opacity = scale.toString();

        // The next circle targets this circle's position (creating the tight tail)
        targetX = (circle as any).x;
        targetY = (circle as any).y;
      });

      requestAnimationFrame(animateCircles);
    };

    const animationId = requestAnimationFrame(animateCircles);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {colors.map((color, index) => {
        // Reduced the blur for a cleaner, ultra-bright neon sci-fi look
        const blurAmount = index === 0 ? 0 : index * 0.2;
        
        return (
          <div
            key={index}
            ref={(el) => (circlesRef.current[index] = el)}
            className="absolute w-6 h-6 rounded-full mix-blend-screen"
            style={{
              backgroundColor: color,
              // Tight, bright neon glow
              boxShadow: `0 0 ${8 + index}px ${color}`,
              filter: `blur(${blurAmount}px)`,
              top: 0,
              left: 0,
            }}
          />
        );
      })}
    </div>
  );
};

export default CursorEffect;
