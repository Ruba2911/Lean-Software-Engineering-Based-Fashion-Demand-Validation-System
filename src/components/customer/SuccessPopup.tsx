import { motion, AnimatePresence } from 'framer-motion';
import { Check, Package, ArrowRight } from 'lucide-react';
import { Design, PreOrder } from '../../types';

interface SuccessPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: () => void;
  cartItems: { design: Design; order: PreOrder }[];
}

export function SuccessPopup({
  isOpen,
  onClose,
  onNavigate,
  cartItems,
}: SuccessPopupProps) {
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.design.estimatedPrice,
    0,
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="bg-[#0A0A0A] border border-white/10 w-full max-w-2xl overflow-hidden"
          >
            {/* Success Animation */}
            <div className="relative bg-gradient-to-b from-[#D4FF00]/10 to-transparent p-12 text-center">
              {/* Confetti Effect */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{
                      opacity: 1,
                      x: Math.random() * 400 - 200,
                      y: -20,
                      rotate: 0
                    }}
                    animate={{
                      opacity: 0,
                      y: 400,
                      rotate: Math.random() * 360
                    }}
                    transition={{
                      duration: 2 + Math.random(),
                      delay: Math.random() * 0.5
                    }}
                    className="absolute"
                    style={{
                      left: '50%',
                      top: '20%',
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: i % 2 === 0 ? '#D4FF00' : '#ffffff'
                      }}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Checkmark Circle */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="relative z-10 w-24 h-24 mx-auto mb-6"
              >
                <div className="absolute inset-0 bg-[#D4FF00]/20 rounded-full animate-pulse" />
                <div className="absolute inset-2 bg-[#D4FF00] rounded-full flex items-center justify-center">
                  <motion.div
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <Check className="w-12 h-12 text-black" strokeWidth={3} />
                  </motion.div>
                </div>
              </motion.div>

              {/* Success Text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h1 className="text-4xl md:text-5xl text-white uppercase tracking-wider mb-3">
                  Prebooked
                  <span className="text-[#D4FF00]"> Successfully!</span>
                </h1>
                <p className="text-white/60 text-sm uppercase tracking-widest">
                  Thank you for your order
                </p>
              </motion.div>
            </div>

            {/* Order Details */}
            <div className="p-8">
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-[#D4FF00]/20 rounded-lg">
                    <Package className="w-5 h-5 text-[#D4FF00]" />
                  </div>
                  <h3 className="text-lg text-white uppercase tracking-wide">
                    Order Summary
                  </h3>
                </div>

                <div className="space-y-3 mb-4">
                  {cartItems.map(({ design }) => (
                    <div key={design.id} className="flex justify-between items-center">
                      <span className="text-white/80">{design.title}</span>
                      <span className="text-white">¥{design.estimatedPrice.toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg text-white uppercase">Total Paid</span>
                    <span className="text-2xl text-[#D4FF00]">
                      ¥{totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Info Box */}
              <div className="bg-[#D4FF00]/10 border border-[#D4FF00]/20 rounded-lg p-4 mb-6">
                <p className="text-white/80 text-sm leading-relaxed">
                  <strong className="text-[#D4FF00]">What's Next?</strong> Your order is now confirmed!
                  We'll notify you when the design reaches minimum demand and moves into production.
                  Track your order status in your orders page.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    onClose();
                    if (onNavigate) onNavigate();
                  }}
                  className="flex-1 py-4 bg-white/10 text-white text-sm uppercase tracking-wider hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  View My Orders
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-4 bg-[#D4FF00] text-black text-sm uppercase tracking-wider hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Continue Shopping
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
