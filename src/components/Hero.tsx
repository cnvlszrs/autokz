"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ShieldCheck, Timer, Banknote } from "lucide-react";
import { useRef } from "react";

const perks = [
  { icon: Timer, text: "От 10 дней до вашего города" },
  { icon: ShieldCheck, text: "Полное сопровождение сделки" },
  { icon: Banknote, text: "Экономия до 30% от рынка РФ" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20"
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-amber/10 blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] rounded-full bg-amber/5 blur-[100px]" />
      </div>

      <motion.div style={{ y, opacity }} className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
          <span className="text-xs tracking-widest uppercase text-zinc-400">
            Алматы · Астана · Актау — вся Россия
          </span>
        </motion.div>

        <h1 className="font-display font-bold leading-[0.95] text-white">
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="block text-5xl sm:text-7xl lg:text-8xl"
          >
            АВТО ИЗ
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="block text-5xl sm:text-7xl lg:text-8xl text-amber"
          >
            КАЗАХСТАНА
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="block text-xl sm:text-2xl lg:text-3xl text-zinc-400 mt-6 font-body font-normal max-w-2xl"
          >
            Подбор, выкуп и доставка автомобилей под ключ.
            <br className="hidden sm:block" /> Без головной боли и скрытых комиссий.
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap items-center gap-5 mt-10"
        >
          <a
            href="#cta"
            className="group inline-flex items-center gap-3 bg-amber text-ink font-semibold rounded-full px-8 py-4 hover:bg-amber-soft transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(245,185,66,0.4)]"
          >
            Рассчитать стоимость
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#process"
            className="inline-flex items-center gap-2 text-zinc-300 border border-white/15 rounded-full px-8 py-4 hover:border-amber hover:text-amber transition-all duration-300"
          >
            Как это работает
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="flex flex-wrap gap-8 mt-14"
        >
          {perks.map((p, i) => (
            <div key={i} className="flex items-center gap-3 text-sm text-zinc-400">
              <p.icon size={18} className="text-amber" />
              {p.text}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Road line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-0 left-0 right-0 h-1 road-line opacity-60"
      />
    </section>
  );
}
