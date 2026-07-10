import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function XPToast({ trigger, amount, label = 'XP' }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!trigger) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(t);
  }, [trigger]);

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -10, scale: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
            className="bg-green text-bg font-bold px-4 py-2 rounded-full shadow-glow num-mono"
          >
            +{amount} {label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
