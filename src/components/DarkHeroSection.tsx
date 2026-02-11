import { motion } from 'motion/react';

export function DarkHeroSection() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] overflow-hidden">
      {/* Large Typography Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-[clamp(4rem,15vw,18rem)] font-bold text-[#D4FF00] uppercase leading-none tracking-tighter"
          style={{ mixBlendMode: 'difference' }}
        >
          STILLNESS
        </motion.h1>
      </div>

      {/* Background Image Grid */}
      <div className="grid grid-cols-3 gap-0 h-screen">
        {[1, 2, 3].map((index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="relative h-full overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]/80 z-10"></div>
            <img
              src={`https://images.unsplash.com/photo-${
                index === 1 ? '1539109136881-3be0616acf4b' :
                index === 2 ? '1544441893-675973e31985' :
                '1490578474895-699cd4e2cf59'
              }?w=800&h=1200&fit=crop`}
              alt={`Fashion ${index}`}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 parallax-image"
            />
          </motion.div>
        ))}
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <p className="text-[#D4FF00] text-sm uppercase tracking-wider mb-2">[ Built for Modern Life ]</p>
              <p className="text-white/60 text-sm leading-relaxed">
                This collection is a continuation of our study in minimal.
                We explore the possibility of understated urban structure.
              </p>
            </div>
            <div>
              <p className="text-[#D4FF00] text-sm uppercase tracking-wider mb-2">[ Japan ]</p>
              <p className="text-white/60 text-sm leading-relaxed">
                In a world driven by speed and spectacle, SS26 offers
                something rare: slowness, thoughtfulness, precision—
                a return to what clothing can and should be.
              </p>
            </div>
            <div className="text-right">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border border-white text-white text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300"
              >
                [ Learn More ]
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
