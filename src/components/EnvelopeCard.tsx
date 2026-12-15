import React from 'react';
import { motion } from 'motion/react';

interface EnvelopeCardProps {
  onOpenLetter: () => void;
  onSeparate: () => void;
}

export const EnvelopeCard: React.FC<EnvelopeCardProps> = ({ onOpenLetter, onSeparate }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-10 pointer-events-none flex flex-col items-center justify-between py-10 sm:py-14 px-4"
    >
      {/* Top title */}
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 0.9, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="font-editorial italic text-xl sm:text-2xl tracking-wide text-white/90 text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
      >
        two souls. one universe.
      </motion.p>

      {/* Center quote card + Envelope */}
      <div className="flex flex-col items-center gap-7 sm:gap-8 w-full max-w-[540px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-full rounded-2xl bg-[rgba(22,4,10,0.56)] backdrop-blur-md border border-white/15 px-6 py-7 sm:px-10 sm:py-9 text-center shadow-[0_18px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)]"
        >
          <p className="font-clean text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-rose-100/65 mb-3">
            In 7 Billion People
          </p>
          <h1 className="font-editorial italic text-3xl sm:text-[44px] leading-tight font-normal text-white drop-shadow-[0_2px_18px_rgba(255,90,120,0.35)]">
            &ldquo;...you found me.&rdquo;
          </h1>
          <p className="font-clean text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-rose-100/60 mt-4">
            Some things are written in the stars
          </p>
        </motion.div>

        {/* Interactive Envelope Button with Heart Seal */}
        <motion.button
          type="button"
          onClick={onOpenLetter}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ scale: 1.09, y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.45, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Open heartfelt letter for Amma"
          className="pointer-events-auto group relative flex items-center justify-center p-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-200/80 cursor-pointer animate-float-gentle"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-xl bg-rose-400/20 blur-lg opacity-60 group-hover:opacity-100 transition-opacity"
          />
          <svg
            width="58"
            height="44"
            viewBox="0 0 58 44"
            fill="none"
            className="relative z-10 drop-shadow-[0_6px_16px_rgba(255,40,80,0.4)]"
            aria-hidden="true"
          >
            {/* Envelope body */}
            <rect
              x="2"
              y="4"
              width="54"
              height="36"
              rx="6"
              fill="#f8fafc"
              stroke="#e2e8f0"
              strokeWidth="1.2"
            />
            {/* Bottom fold lines */}
            <path
              d="M4 37L23 22M54 37L35 22"
              stroke="#cbd5e1"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Top flap */}
            <path
              d="M3.5 6.5L26.2 24.4C27.8 25.7 30.2 25.7 31.8 24.4L54.5 6.5"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Red heart seal */}
            <path
              d="M29 24.2C29 24.2 21.8 19.2 21.8 14.3C21.8 11.7 23.9 9.8 26.3 10.1C27.7 10.3 28.5 11.2 29 12.2C29.5 11.2 30.3 10.3 31.7 10.1C34.1 9.8 36.2 11.7 36.2 14.3C36.2 19.2 29 24.2 29 24.2Z"
              fill="#ef233c"
            />
          </svg>
        </motion.button>
      </div>

      {/* Bottom instruction (also clickable on desktop as a clean separate action) */}
      <motion.button
        type="button"
        onClick={onSeparate}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.72 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="pointer-events-auto font-clean text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-rose-100/75 text-center px-4 py-2 rounded-md focus-visible:outline focus-visible:outline-white/50 cursor-pointer"
      >
        Pull apart with two fingers to separate <span aria-hidden="true">✦</span>
      </motion.button>
    </motion.div>
  );
};
