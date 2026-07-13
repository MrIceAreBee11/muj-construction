import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  theme?: 'light' | 'dark';
}

export default function Modal({ isOpen, onClose, title, children, theme = 'dark' }: ModalProps) {
  const isLight = theme === 'light';

  // Prevent background scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className={`relative w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh] shadow-2xl z-10 rounded-lg border ${
              isLight 
                ? 'bg-white border-neutral-200 text-neutral-900' 
                : 'bg-neutral-950 border-neutral-800 text-white'
            }`}
          >
            {/* Top Branding Line (Red and Blue) */}
            <div className="h-1 w-full flex">
              <div className="w-1/2 h-full bg-[#0156C5]" />
              <div className="w-1/2 h-full bg-[#FF1E27]" />
            </div>

            {/* Header */}
            <div className={`flex items-center justify-between p-6 border-b ${
              isLight ? 'border-neutral-150 bg-neutral-50/50' : 'border-neutral-850'
            }`}>
              <h2 className={`font-display text-xl md:text-2xl font-black tracking-tight uppercase ${
                isLight ? 'text-[#021B4E]' : 'text-white'
              }`}>
                {title}
              </h2>
              <button
                onClick={onClose}
                className={`p-1.5 rounded-full transition-all cursor-pointer ${
                  isLight 
                    ? 'hover:bg-neutral-150 text-neutral-400 hover:text-neutral-900' 
                    : 'hover:bg-neutral-900 text-gray-400 hover:text-white'
                }`}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className={`p-6 md:p-8 overflow-y-auto flex-1 ${
              isLight ? 'text-neutral-800 bg-white' : 'text-neutral-300'
            }`}>
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
