/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CosmicCanvas } from './components/CosmicCanvas';
import { EnvelopeCard } from './components/EnvelopeCard';
import { AmmaLetterModal } from './components/AmmaLetterModal';

export default function App() {
  const [isMerged, setIsMerged] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  const handleMerge = useCallback(() => {
    setIsMerged(true);
  }, []);

  const handleSeparate = useCallback(() => {
    setIsLetterOpen(false);
    setIsMerged(false);
  }, []);

  const handleOpenLetter = useCallback(() => {
    setIsLetterOpen(true);
  }, []);

  const handleCloseLetter = useCallback(() => {
    setIsLetterOpen(false);
  }, []);

  return (
    <main className="relative w-screen h-dvh overflow-hidden bg-black text-white select-none">
      {/* Cosmic Canvas (YOU & ME Souls -> 3D Particle Heart -> 3D Blooming Flower & Petals) */}
      <CosmicCanvas
        isMerged={isMerged}
        isLetterOpen={isLetterOpen}
        onMerge={handleMerge}
        onSeparate={handleSeparate}
      />

      {/* Pre-merge cosmic UI overlay */}
      <AnimatePresence>
        {!isMerged && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="fixed inset-0 z-10 pointer-events-none flex flex-col items-center justify-between py-10 sm:py-14 px-4"
          >
            <p className="font-editorial italic text-xl sm:text-2xl tracking-wide text-white/90 text-center">
              two souls. one universe.
            </p>

            <p className="font-clean text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-white/75 text-center">
              Drag the souls together <span aria-hidden="true">✦</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Post-merge quote card & envelope */}
      <AnimatePresence>
        {isMerged && !isLetterOpen && (
          <EnvelopeCard onOpenLetter={handleOpenLetter} onSeparate={handleSeparate} />
        )}
      </AnimatePresence>

      {/* Final Personalized Letter Modal for Amma */}
      <AnimatePresence>
        {isLetterOpen && <AmmaLetterModal onClose={handleCloseLetter} />}
      </AnimatePresence>
    </main>
  );
}
