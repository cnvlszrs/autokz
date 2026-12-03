"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function GlowBall() {
  const { scrollYProgress } = useScroll();
  // Плавное отставание за скроллом — "маслянистое" движение
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20, mass: 0.8 });

  // Стартуем чуть выше центра, спускаемся ниже
  const y = useTransform(smooth, [0, 1], ["8vh", "78vh"]);
  const x = useTransform(smooth, [0, 0.5, 1], ["62vw", "58vw", "64vw"]);

  // Лёгкая ротация и пульсация радиуса размытия
  const rotate = useTransform(smooth, [0, 1], [0, 45]);
  const scale = useTransform(smooth, [0, 0.5, 1], [1, 1.12, 1]);

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 z-0 pointer-events-none"
      style={{ y, x, rotate, scale }}
    >
      <div
        className="relative w-[46vw] h-[46vw] max-w-[560px] max-h-[560px] min-w-[320px] min-h-[320px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, rgba(255,220,150,0.5)   // 0.35 — ещё тише, 0.6 — ярче  // поставь 1 — будет максимально сочно   // 0.35 — ещё тише, 0.6 — ярче  // первое значение — ядро, крути вниз до 0.15 0%, rgba(245,185,66,0.28) 38%, rgba(245,185,66,0.08) 62%, transparent 75%)",
          filter: "blur(60px)",
        }}
      >
        {/* Шум поверх свечения — контраст, но не кислота */}
        <div
          className="absolute inset-0 rounded-full mix-blend-overlay opacity-60"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
            backgroundSize: "300px 300px",
            filter: "blur(2px)",
          }}
        />
        {/* Внутренняя виньетка, чтобы шарик не был плоским */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 65% 70%, transparent 40%, rgba(10,10,11,0.35) 100%)",
          }}
        />
      </div>
    </motion.div>
  );
}
