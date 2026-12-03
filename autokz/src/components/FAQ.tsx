"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { fadeUp } from "@/lib/anim";

const items = [
  {
    q: "Это вообще легально?",
    a: "Да. Перегон и ввоз автомобилей из Казахстана в РФ полностью законны. Мы работаем по договору, оформляем экспорт из КЗ и полный пакет документов для постановки на учёт в РФ.",
  },
  {
    q: "Сколько занимает весь процесс?",
    a: "В среднем 10–14 дней: 2–4 дня на подбор и проверку, 1–2 дня на выкуп и документы, 5–8 дней на доставку в зависимости от вашего города.",
  },
  {
    q: "Какая наценка за услугу?",
    a: "Фиксированная комиссия, прописанная в договоре до старта работы. Никаких скрытых платежей и «допов» в процессе — итоговая сумма известна заранее.",
  },
  {
    q: "Можно ли купить машину в кредит?",
    a: "Мы не кредитуем сами, но подготовим все документы для вашего банка. Многие клиенты оформляют кредит/лизинг уже на этапе получения авто в РФ.",
  },
  {
    q: "Что если машина сломается в пути?",
    a: "Доставка застрахована. Если едет автовоз — страховка на полную стоимость авто. Если своим ходом — сопровождающий водитель и сервисная поддержка на всём маршруте.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-coal/40 border-y border-white/5">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-5xl text-white mb-16 text-center"
        >
          ЧАСТЫЕ ВОПРОСЫ
        </motion.h2>

        <div className="flex flex-col gap-3">
          {items.map((item, i) => {
            const open = openIdx === i;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-40px" }}
                className={`glass rounded-2xl overflow-hidden transition-colors duration-300 ${open ? "border-amber/30" : ""}`}
              >
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-7 py-6 text-left"
                >
                  <span className={`font-semibold transition-colors duration-300 ${open ? "text-amber" : "text-white"}`}>
                    {item.q}
                  </span>
                  <Plus
                    size={20}
                    className={`shrink-0 transition-transform duration-300 ${open ? "rotate-45 text-amber" : "text-zinc-500"}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-7 pb-7 text-sm text-zinc-400 leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
