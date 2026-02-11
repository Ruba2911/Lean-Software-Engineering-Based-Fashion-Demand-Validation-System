import { useState } from 'react';
import { User, Design, PreOrder } from '../../types';
import { DarkProductCard } from '../DarkProductCard';
import { DarkHeroSection } from '../DarkHeroSection';
import { DarkAvailableNowSection } from '../DarkAvailableNowSection';
import { DarkBrandMotto } from '../DarkBrandMotto';
import { DesignDetailsModal } from './DesignDetailsModal';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface DarkDesignFeedProps {
  user: User | null;
  designs: Design[];
  preOrders: PreOrder[];
  onLike: (designId: string) => void;
  onAddToCart: (designId: string) => void;
  hasLiked: (designId: string) => boolean;
  hasPreOrdered: (designId: string) => boolean;
  cartCount: number;
  onNavigateToCart: () => void;
}

export function DarkDesignFeed({
  user,
  designs,
  preOrders,
  onLike,
  onAddToCart,
  hasLiked,
  hasPreOrdered,
  cartCount,
  onNavigateToCart,
}: DarkDesignFeedProps) {
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null);

  const activeDesigns = designs.filter(d => d.status !== 'dropped');

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Hero Section */}
      <DarkHeroSection />

      {/* Available Now Section */}
      <DarkAvailableNowSection />

      {/* Product Grid Section */}
      <div className="bg-[#0A0A0A] py-20" id="products">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8">
          {/* Horizontal Scrollable Grid for Mobile, Regular Grid for Desktop */}
          <div className="overflow-x-auto pb-6 -mx-4 px-4 md:overflow-visible md:mx-0 md:px-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-w-max md:min-w-0 stagger-children">
              {activeDesigns.slice(0, 8).map((design, index) => (
                <div 
                  key={design.id} 
                  className="w-[280px] md:w-auto"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <DarkProductCard
                    design={design}
                    onLike={() => onLike(design.id)}
                    onAddToCart={() => onAddToCart(design.id)}
                    onViewDetails={() => setSelectedDesign(design)}
                    hasLiked={hasLiked(design.id)}
                    hasPreOrdered={hasPreOrdered(design.id)}
                    showActions={!!user}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* View All Button */}
          {activeDesigns.length > 8 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: '#D4FF00', color: '#000000' }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-4 border-2 border-white text-white text-sm uppercase tracking-widest hover:border-[#D4FF00] transition-all duration-300"
              >
                [ View All Products ]
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Brand Motto Section */}
      <DarkBrandMotto />

      {/* Additional Product Grid (if needed) */}
      {activeDesigns.length > 8 && (
        <div className="bg-[#0A0A0A] py-20 border-t border-white/10">
          <div className="max-w-[1600px] mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight mb-2">
                MORE FROM THE COLLECTION
              </h2>
              <p className="text-white/60 text-sm uppercase tracking-wider">
                Extended Range / Limited Stock
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
              {activeDesigns.slice(8).map((design, index) => (
                <div key={design.id} style={{ animationDelay: `${index * 0.1}s` }}>
                  <DarkProductCard
                    design={design}
                    onLike={() => onLike(design.id)}
                    onAddToCart={() => onAddToCart(design.id)}
                    onViewDetails={() => setSelectedDesign(design)}
                    hasLiked={hasLiked(design.id)}
                    hasPreOrdered={hasPreOrdered(design.id)}
                    showActions={!!user}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Floating Cart Button */}
      {user && cartCount > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onNavigateToCart}
          className="fixed bottom-8 right-8 bg-[#D4FF00] text-black p-5 shadow-2xl z-40 hover:bg-white transition-colors duration-300 border-2 border-[#D4FF00]"
        >
          <div className="relative">
            <ShoppingBag className="w-7 h-7" />
            <span className="absolute -top-3 -right-3 bg-black text-[#D4FF00] text-xs w-6 h-6 flex items-center justify-center font-bold border-2 border-[#D4FF00]">
              {cartCount}
            </span>
          </div>
        </motion.button>
      )}

      {/* Design Details Modal */}
      {selectedDesign && user && (
        <DesignDetailsModal
          design={selectedDesign}
          isOpen={!!selectedDesign}
          onClose={() => setSelectedDesign(null)}
          onLike={() => onLike(selectedDesign.id)}
          onAddToCart={() => onAddToCart(selectedDesign.id)}
          hasLiked={hasLiked(selectedDesign.id)}
          hasPreOrdered={hasPreOrdered(selectedDesign.id)}
          userId={user.id}
          userName={user.name}
        />
      )}
    </div>
  );
}