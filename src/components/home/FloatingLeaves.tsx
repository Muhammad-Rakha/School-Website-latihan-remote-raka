"use client";

import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

// Fixed (not random) so server and client render identically — avoids hydration mismatches.
const LEAVES = [
  { top: "12%", left: "8%", size: 22, duration: 7, delay: 0, rotate: -18, opacity: 0.35 },
  { top: "22%", left: "88%", size: 16, duration: 9, delay: 0.6, rotate: 12, opacity: 0.3 },
  { top: "68%", left: "5%", size: 18, duration: 8, delay: 1.2, rotate: 24, opacity: 0.25 },
  { top: "78%", left: "92%", size: 24, duration: 10, delay: 0.3, rotate: -10, opacity: 0.3 },
  { top: "40%", left: "15%", size: 14, duration: 6.5, delay: 1.8, rotate: 30, opacity: 0.2 },
  { top: "8%", left: "45%", size: 18, duration: 8.5, delay: 0.9, rotate: -20, opacity: 0.22 },
  { top: "55%", left: "78%", size: 15, duration: 7.5, delay: 1.5, rotate: 16, opacity: 0.28 },
  { top: "88%", left: "40%", size: 20, duration: 9.5, delay: 0.4, rotate: -14, opacity: 0.24 },
];

export function FloatingLeaves() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {LEAVES.map((leaf, i) => (
        <motion.div
          key={i}
          className="absolute text-leaf-500"
          style={{
            top: leaf.top,
            left: leaf.left,
            opacity: leaf.opacity,
          }}
          animate={{
            y: [0, -18, 0],
            rotate: [leaf.rotate, leaf.rotate + 12, leaf.rotate],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Leaf size={leaf.size} strokeWidth={1.5} />
        </motion.div>
      ))}
    </div>
  );
}
