"use client";

import { motion } from "framer-motion";
import { Fuel, Gauge, ArrowUpRight } from "lucide-react";
import { scaleIn } from "@/lib/anim";

const cars = [
  {
    name: "Toyota Land Cruiser 300",
    price: "от 7.4 млн ₽",
    year: "2023",
    engine: "3.3D",
    power: "299 л.с.",
    tag: "Хит",
  },
  {
    name: "BMW X5 G05",
    price: "от 5.9 млн ₽",
    year: "2022",
    engine: "3.0D",
    power: "249 л.с.",
    tag: "Выгода 25%",
  },
  {
    name: "Lexus RX 350",
    price: "от 4.8 млн ₽",
    year: "2022",
    engine: "3.5",
    power: "299 л.с.",
    tag: "В наличии",
  },
  {
    name: "Mercedes-Benz GLE 450",
    price: "от 6.7 млн ₽",
    year: "2023",
    engine: "3.0",
    power: "367 л.с.",
    tag: "Под заказ",
  },
];

export default function Fleet() {
  return (
    <section id="fleet" className="py-24 lg:py-32 bg-coal/40 border-y border-white/5 relative overflow-hidden">
      <span className="absolute -top-8 right-0 font-display font-bold text-[16vw] leading-none text-stroke opacity-30 pointer-events-none select-none">
        AUTO
      </span>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <motion.p
              variants={scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="text-amber text-xs tracking-[0.4em] uppercase mb-4"
            >
              Автопарк
            </motion.p>
            <motion.h2
              variants={scaleIn}
              custom={1}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="font-display font-bold text-3xl sm:text-5xl text-white"
            >
              ПРИМЕРЫ ИЗ НЕДАВНИХ ПЕРЕГОНОВ
            </motion.h2>
          </div>
          <motion.a
            variants={scaleIn}
            custom={2}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            href="#cta"
            className="group inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-amber transition-colors"
          >
            Запросить актуальный каталог
            <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cars.map((c, i) => (
            <motion.article
              key={c.name}
              variants={scaleIn}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="glass glow-border rounded-2xl overflow-hidden group cursor-pointer"
            >
              <div className="relative h-44 bg-gradient-to-br from-zinc-800 via-zinc-900 to-ink flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-amber/0 group-hover:bg-amber/5 transition-colors duration-500" />
                <Gauge size={64} className="text-zinc-700 group-hover:text-amber group-hover:scale-110 transition-all duration-700" />
                <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase bg-amber text-ink font-bold rounded-full px-3 py-1">
                  {c.tag}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold text-white text-sm leading-snug">
                    {c.name}
                  </h3>
                  <span className="text-xs text-zinc-500 shrink-0">{c.year}</span>
                </div>
                <div className="flex items-center gap-4 mt-4 text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5"><Fuel size={14} className="text-amber" /> {c.engine}</span>
                  <span className="flex items-center gap-1.5"><Gauge size={14} className="text-amber" /> {c.power}</span>
                </div>
                <p className="font-display font-bold text-amber mt-5 group-hover:translate-x-1 transition-transform duration-300">
                  {c.price}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
