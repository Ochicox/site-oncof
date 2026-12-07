"use client";
import { motion } from "framer-motion";

// Botão padrão do site: hover (eleva + escala), clique (afunda) e brilho deslizante.
// [EDITÁVEL] Cores das variantes e intensidade das animações (whileHover / whileTap)
const variants = {
  primary: "bg-action text-paper border border-paper/25 shadow-lg shadow-black/20",
  light: "bg-paper text-brand shadow-lg shadow-black/20",
  outline: "border-2 border-action text-action hover:bg-action hover:text-paper",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  small?: boolean;
  className?: string;
};

export default function Button({ href, children, variant = "primary", small, className = "" }: Props) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.95, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 20 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-colors duration-300 ${
        small ? "px-4 py-1.5 text-sm" : "px-7 py-3"
      } ${variants[variant]} ${className}`}
    >
      {/* brilho que atravessa o botão no hover */}
      <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/25 transition-all duration-700 group-hover:left-[150%]" />
      <span className="relative">{children}</span>
    </motion.a>
  );
}
