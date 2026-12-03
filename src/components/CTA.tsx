"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function CTA() {
  const [sent, setSent] = useState(false);

  return (
    <section id="cta" className="relative py-24 lg:py-36 overflow-hidden">
      {/* glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-amber/10 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-4xl sm:text-6xl text-white leading-tight"
        >
          ВАША МАШИНА УЖЕ
          <br />
          <span className="text-amber">ЖДЁТ В КАЗАХСТАНЕ</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-zinc-400 mt-6 max-w-xl mx-auto"
        >
          Оставьте заявку — за 30 минут рассчитаем под ваш бюджет: какие
          модели выгоднее всего и сколько вы сэкономите.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12"
        >
          {sent ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass rounded-2xl px-8 py-6 inline-flex items-center gap-3"
            >
              <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white font-semibold">Заявка принята! Перезвоним в течение часа.</span>
            </motion.div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="glass glow-border rounded-full p-2 flex flex-col sm:flex-row gap-2 max-w-lg mx-auto"
            >
              <input
                type="tel"
                required
                placeholder="+7 (___) ___-__-__"
                className="flex-1 bg-transparent px-6 py-3 text-white placeholder:text-zinc-500 outline-none"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 bg-amber text-ink font-semibold rounded-full px-7 py-3 hover:bg-amber-soft transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,185,66,0.4)]"
              >
                Получить расчёт
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
          <p className="text-xs text-zinc-600 mt-5">
            Никакого спама. Только один звонок с конкретными цифрами.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
