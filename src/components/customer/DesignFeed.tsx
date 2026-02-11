import { useState } from 'react';
import { User, Design, PreOrder } from '../../types';
import { PremiumDesignCard } from '../PremiumDesignCard';
import { DesignDetailsModal } from './DesignDetailsModal';
import { HeroSection } from '../HeroSection';
import { ShoppingBag, Sparkles, TrendingUp } from 'lucide-react';

interface DesignFeedProps {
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

export function DesignFeed({
  user,
  designs,
  preOrders,
  onLike,
  onAddToCart,
  hasLiked,
  hasPreOrdered,
  cartCount,
  onNavigateToCart,
}: DesignFeedProps) {
  const [filter, setFilter] = useState<'all' | 'demand-building' | 'approved'>('all');
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null);

  const filteredDesigns = designs.filter(d => {
    if (d.status === 'dropped') return false;
    if (filter === 'all') return true;
    return d.status === filter;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16" id="designs">
        {/* Stats Bar */}
        {user && (
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#FFFDFB] rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-gradient-to-br from-[#F2A59D]/20 to-[#FFCDB8]/20 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-[#F2A59D]" />
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Designs You Liked</p>
                  <p className="text-2xl text-[#1A2332]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {designs.filter(d => hasLiked(d.id)).length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#FFFDFB] rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-gradient-to-br from-[#2D7F5F]/20 to-[#3A9B77]/20 rounded-xl">
                  <ShoppingBag className="w-6 h-6 text-[#2D7F5F]" />
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Pre-Booked</p>
                  <p className="text-2xl text-[#1A2332]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {preOrders.length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#F2A59D] to-[#FFCDB8] rounded-2xl p-6 shadow-sm text-[#1A2332]">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-white/30 rounded-xl">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm">Reward Points</p>
                  <p className="text-2xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {user.rewardPoints}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-[#FFF9F5] to-[#FFFDFB] border border-[#FFCDB8]/30 rounded-2xl p-8 mb-12 shadow-sm">
          <h3 className="text-2xl text-[#1A2332] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            How It Works
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="w-10 h-10 bg-gradient-to-br from-[#F2A59D] to-[#FFCDB8] rounded-full flex items-center justify-center text-white mb-3">
                1
              </div>
              <h4 className="text-[#1A2332] mb-2">Vote for Designs</h4>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Like designs you love. Each vote helps reach production goals
              </p>
            </div>
            <div>
              <div className="w-10 h-10 bg-gradient-to-br from-[#F2A59D] to-[#FFCDB8] rounded-full flex items-center justify-center text-white mb-3">
                2
              </div>
              <h4 className="text-[#1A2332] mb-2">Pre-Book Your Favorites</h4>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Secure your piece. Only manufactured if demand is met
              </p>
            </div>
            <div>
              <div className="w-10 h-10 bg-gradient-to-br from-[#F2A59D] to-[#FFCDB8] rounded-full flex items-center justify-center text-white mb-3">
                3
              </div>
              <h4 className="text-[#1A2332] mb-2">Get Notified</h4>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Track status and earn rewards for participation
              </p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-3 rounded-full transition-all duration-300 whitespace-nowrap ${
              filter === 'all'
                ? 'bg-gradient-to-r from-[#F2A59D] to-[#FFCDB8] text-[#1A2332] shadow-md'
                : 'bg-[#FFFDFB] text-[#6B7280] hover:bg-[#E8E6E3]'
            }`}
          >
            All Designs
          </button>
          <button
            onClick={() => setFilter('demand-building')}
            className={`px-6 py-3 rounded-full transition-all duration-300 whitespace-nowrap ${
              filter === 'demand-building'
                ? 'bg-gradient-to-r from-[#F2A59D] to-[#FFCDB8] text-[#1A2332] shadow-md'
                : 'bg-[#FFFDFB] text-[#6B7280] hover:bg-[#E8E6E3]'
            }`}
          >
            Vote Now
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-6 py-3 rounded-full transition-all duration-300 whitespace-nowrap ${
              filter === 'approved'
                ? 'bg-gradient-to-r from-[#F2A59D] to-[#FFCDB8] text-[#1A2332] shadow-md'
                : 'bg-[#FFFDFB] text-[#6B7280] hover:bg-[#E8E6E3]'
            }`}
          >
            In Production
          </button>
        </div>

        {/* Design Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDesigns.map((design, index) => (
            <div 
              key={design.id} 
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PremiumDesignCard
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

        {filteredDesigns.length === 0 && (
          <div className="text-center py-16">
            <p className="text-[#6B7280] text-lg">No designs found in this category</p>
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
      {user && cartCount > 0 && (
        <button
          onClick={onNavigateToCart}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-[#F2A59D] to-[#FFCDB8] text-[#1A2332] p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 z-40"
        >
          <div className="relative">
            <ShoppingBag className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-[#1A2332] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          </div>
        </button>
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
