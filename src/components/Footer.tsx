"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="border-t border-white/5 py-8"
    >
      <div className="mx-auto max-w-6xl px-6 text-center text-sm italic text-gray-500">
        {new Date().getFullYear()} Automatizado · <span className="text-orange-brand not-italic">@adsborba</span> · Todos os direitos reservados
      </div>
    </motion.footer>
  );
}
