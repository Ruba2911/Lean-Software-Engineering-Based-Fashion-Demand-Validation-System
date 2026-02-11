import { motion } from 'motion/react';

export function DarkBrandMotto() {
  return (
    <div className="bg-[#0A0A0A] py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white uppercase leading-none mb-8">
            QUIET <span className="text-[#D4FF00]">·</span> MATERIAL <span className="text-[#D4FF00]">·</span> CLARITY
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12 mt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-[#D4FF00] text-sm uppercase tracking-widest mb-4">QUIET</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Design stripped of excess. Form follows function. 
                Pieces that speak through silence, not spectacle.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-[#D4FF00] text-sm uppercase tracking-widest mb-4">MATERIAL</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Refined fabrics, precise construction. 
                Every thread chosen for longevity, comfort, and purpose.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h3 className="text-[#D4FF00] text-sm uppercase tracking-widest mb-4">CLARITY</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Intention in every detail. Clean lines, honest materials, 
                timeless design that transcends trends.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
