import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface AmmaLetterModalProps {
  onClose: () => void;
}

const PARAGRAPHS = [
  "I may tell you every day how much I love you, but I don't think I'll ever find words that are enough to express what you truly mean to me.",
  'Thank you for being my strength, my biggest support, my happiness and my safest place. Every little thing you do for me means more than I could ever explain.',
  "I know I still have so much to achieve, and one of my biggest dreams is to give you a life filled with happiness, comfort and everything you've ever wished for.",
  "No matter how much I grow, how far I go or where life takes me, I'll always be your little boy.",
];

export const AmmaLetterModal: React.FC<AmmaLetterModalProps> = ({ onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      onClick={onClose}
      className="fixed inset-0 z-20 flex items-center justify-center p-4 sm:p-6 bg-[rgba(18,2,6,0.72)] backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="amma-letter-greeting"
    >
      {/* Subtle warm dark-red radial aura behind the glass card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(190,24,60,0.28)_0%,rgba(90,6,24,0.12)_52%,transparent_75%)] blur-2xl"
      />

      {/* Glassmorphism Letter Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 10 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[490px] max-h-[86dvh] flex flex-col rounded-[24px] bg-[rgba(50,24,31,0.62)] backdrop-blur-xl border border-rose-200/25 shadow-[0_24px_70px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,215,225,0.22)]"
      >
        {/* Top-right Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close letter"
          className="absolute top-3.5 right-3.5 z-10 flex items-center justify-center w-10 h-10 rounded-full text-rose-100/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-200/80 cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={2} />
        </button>

        {/* Scrollable Inner Letter Content */}
        <div className="letter-scroll overflow-y-auto px-6 py-8 sm:px-10 sm:py-10 text-center">
          {/* Visually special greeting */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6"
          >
            <h2
              id="amma-letter-greeting"
              className="font-editorial italic font-medium text-[28px] sm:text-[33px] leading-snug tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#ffe4ea] via-[#f9bfd0] to-[#f4b39c] drop-shadow-[0_2px_12px_rgba(244,143,177,0.28)]"
            >
              Dear Amma, <span className="text-rose-400 not-italic">❤️</span>
            </h2>
            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-px w-20 bg-gradient-to-r from-transparent via-rose-200/45 to-transparent"
            />
          </motion.div>

          {/* Heartfelt Body Paragraphs — Exact text preserved */}
          <div className="space-y-4 sm:space-y-[18px] font-clean text-[14.5px] sm:text-[15.5px] leading-[1.75] font-light text-rose-50/92">
            {PARAGRAPHS.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.22 + index * 0.11,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Subtle emphasis on the final "I love you, Amma" sentence */}
            <motion.p
              initial={{ opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.68,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pt-1 font-medium text-[15.5px] sm:text-[16.5px] text-[#ffd6e2] drop-shadow-[0_0_14px_rgba(255,150,185,0.28)]"
            >
              I love you, Amma. More than words could ever say. ❤️
            </motion.p>
          </div>

          {/* Warm Sign-off */}
          <motion.p
            initial={{ opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.82,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-6 sm:mt-7 font-editorial italic text-[21px] sm:text-[23px] text-[#f7c5d3] tracking-wide"
          >
            Forever your son.
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
};
