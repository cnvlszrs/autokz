"use client";

import { motion } from "framer-motion";
import { Search, FileCheck, Truck, KeyRound } from "lucide-react";
import { fadeUp, stagger } from "@/lib/anim";

const steps = [
  {
    icon: Search,
    num: "01",
    title: "Подбор и проверка",
    text: "Ищем авто по вашим параметрам: история, юридическая чистота, диагностика на месте — отчёт до выкупа.",
  },
  {
    icon: FileCheck,
    num: "02",
    title: "Выкуп и оформление",
    text: "Заключаем договор, оплачиваем продавцу, оформляем экспортные документы. Вы просто следите за статусом.",
  },
  {
    icon: Truck,
    num: "03",
    title: "Доставка",
    text: "Перегон своим ходом или автовозом с полной страховкой. GPS-трекинг на всём маршруте, фотоотчёты.",
  },
  {
    icon: KeyRound,
    num: "04",
    title: "Постановка на учёт",
    text: "Растаможка, СБКТС, ЭПТС, ГИБДД — всё берём на себя. Получаете ключи и едете на своём авто.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-amber text-xs tracking-[0.4em] uppercase mb-4"
        >
          Процесс
        </motion.p>
        <motion.h2
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-5xl text-white max-w-2xl leading-tight"
        >
          ЧЕТЫРЕ ШАГА
          <br />
          <span className="text-zinc-500">И МАШИНА У ВАС</span>
        </motion.h2>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-16"
        >
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              variants={fadeUp}
              custom={i}
              className="glass glow-border rounded-2xl p-8 group hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-amber/10 flex items-center justify-center group-hover:bg-amber group-hover:text-ink text-amber transition-colors duration-500">
                  <s.icon size={22} />
                </div>
                <span className="font-display font-bold text-5xl text-stroke">{s.num}</span>
              </div>
              <h3 className="font-display font-semibold text-white mt-8 mb-3">{s.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{s.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
