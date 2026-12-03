"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { fadeUp, stagger } from "@/lib/anim";

const reviews = [
  {
    name: "Дмитрий, Москва",
    car: "Toyota Camry 70",
    text: "Заказывал Camry из Алматы. От заявки до ключей — 12 дней. Каждый этап с фотоотчётом, ни одного сюрприза. Сэкономил почти 400 тысяч против московских объявлений.",
  },
  {
    name: "Анна, Казань",
    car: "Hyundai Tucson",
    text: "Переживала, что дистанционно покупать машину страшно. Ребята проверили всё до мелочей, прислали видео с диагностикой. Машина приехала лучше, чем ожидала.",
  },
  {
    name: "Игорь, Новосибирск",
    car: "BMW 530i G30",
    text: "Брал под заказ. Подобрали экземпляр с идеальной историей за неделю, оформили ЭПТС и СБКТС без моего участия. Всё по договору, рекомендую.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-amber text-xs tracking-[0.4em] uppercase mb-4"
        >
          Отзывы
        </motion.p>
        <motion.h2
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-5xl text-white mb-16"
        >
          ЧТО ГОВОРЯТ ВЛАДЕЛЬЦЫ
        </motion.h2>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-3 gap-5"
        >
          {reviews.map((r, i) => (
            <motion.figure
              key={i}
              variants={fadeUp}
              custom={i}
              className="glass glow-border rounded-2xl p-8 relative hover:-translate-y-2 transition-transform duration-500"
            >
              <Quote size={32} className="text-amber/30 absolute top-6 right-6" />
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={14} className="fill-amber text-amber" />
                ))}
              </div>
              <blockquote className="text-sm text-zinc-300 leading-relaxed">«{r.text}»</blockquote>
              <figcaption className="mt-6 pt-5 border-t border-white/5">
                <p className="font-semibold text-white text-sm">{r.name}</p>
                <p className="text-xs text-zinc-500 mt-1">{r.car}</p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
