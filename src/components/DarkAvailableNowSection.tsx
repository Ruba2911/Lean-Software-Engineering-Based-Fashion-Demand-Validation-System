import { motion } from 'motion/react';

export function DarkAvailableNowSection() {
  return (
    <div className="bg-[#0A0A0A] py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 uppercase tracking-tight">
            <span className="text-white">SS26, </span>
            <span className="text-[#D4FF00]">AVAILABLE NOW</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-1 max-w-3xl mx-auto leading-relaxed">
            Each Piece Released In Limited Numbers—Crafted Slowly,
          </p>
          <p className="text-white/70 text-base md:text-lg mb-10 max-w-3xl mx-auto leading-relaxed">
            Meant To Be Worn Deliberately.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: '#D4FF00', color: '#000000' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-white text-white text-sm uppercase tracking-widest hover:border-[#D4FF00] transition-all duration-300"
          >
            [ LEARN MORE ]
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}