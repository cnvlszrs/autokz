"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const items = [
  { value: 1200, suffix: "+", label: "автомобилей доставлено" },
  { value: 10, suffix: " дней", label: "средний срок перегона" },
  { value: 30, suffix: "%", label: "экономия против рынка РФ" },
  { value: 98, suffix: "%", label: "клиентов рекомендуют нас" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setN(Math.round(eased * value));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white">
      {n.toLocaleString("ru-RU")}
      <span className="text-amber">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {items.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-ink p-8 lg:p-10 text-center group hover:bg-coal transition-colors duration-500"
            >
              <Counter value={s.value} suffix={s.suffix} />
              <p className="text-sm text-zinc-500 mt-3">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
