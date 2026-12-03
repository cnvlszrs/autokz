import { Send, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 bg-coal/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber flex items-center justify-center font-display font-bold text-ink text-sm">
            IR
          </div>
          <span className="font-display font-bold tracking-wider text-white text-sm">IRONLINE</span>
        </div>

        <p className="text-xs text-zinc-600 text-center">
          © 2026 IRONLINE. Перегон авто из Казахстана. Все права защищены.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-zinc-400 hover:text-amber hover:border-amber/40 transition-all duration-300"
            aria-label="Telegram"
          >
            <Send size={16} />
          </a>
          <a
            href="#"
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-zinc-400 hover:text-amber hover:border-amber/40 transition-all duration-300"
            aria-label="Телефон"
          >
            <Phone size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
