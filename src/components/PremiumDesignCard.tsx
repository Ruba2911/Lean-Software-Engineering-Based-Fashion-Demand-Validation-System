import { Design } from '../types';
import { StatusBadge } from './StatusBadge';
import { DemandProgress } from './DemandProgress';
import { Heart } from 'lucide-react';

interface PremiumDesignCardProps {
  design: Design;
  onLike?: () => void;
  onAddToCart?: () => void;
  onViewDetails?: () => void;
  hasLiked?: boolean;
  hasPreOrdered?: boolean;
  showActions?: boolean;
}

export function PremiumDesignCard({
  design,
  onLike,
  onAddToCart,
  onViewDetails,
  hasLiked = false,
  hasPreOrdered = false,
  showActions = true,
}: PremiumDesignCardProps) {
  return (
    <div className="group relative bg-[#FFFDFB] rounded-2xl overflow-hidden hover-lift cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500">
      {/* Image Container */}
      <div 
        className="relative h-[420px] overflow-hidden bg-[#E8E6E3]"
        onClick={onViewDetails}
      >
        <img
          src={design.imageUrl}
          alt={design.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A2332]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <StatusBadge status={design.status} size="sm" />
        </div>

        {/* Like Button */}
        {showActions && design.status === 'demand-building' && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onLike?.();
            }}
            className={`absolute top-4 left-4 p-3 rounded-full backdrop-blur-md transition-all duration-300 ${
              hasLiked
                ? 'bg-[#F2A59D] text-white shadow-lg scale-110'
                : 'bg-white/80 text-[#1A2332] hover:bg-[#F2A59D] hover:text-white hover:scale-110'
            }`}
          >
            <Heart className={`w-5 h-5 ${hasLiked ? 'fill-current' : ''}`} />
          </button>
        )}

        {/* Demand Progress (Bottom Overlay) */}
        {design.status === 'demand-building' && (
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#1A2332] to-transparent">
            <DemandProgress 
              current={design.currentPreOrders} 
              minimum={design.minimumDemand}
              minimal={true}
              showPercentage={false}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div onClick={onViewDetails}>
          <div className="flex items-start justify-between mb-2">
            <h3 
              className="text-xl text-[#1A2332] tracking-wide group-hover:text-[#F2A59D] transition-colors duration-300" 
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {design.title}
            </h3>
            {showActions && design.status === 'demand-building' && (
              <div className="flex items-center gap-1 text-sm text-[#6B7280]">
                <Heart className="w-4 h-4" />
                <span>{design.currentLikes}</span>
              </div>
            )}
          </div>
          <p className="text-sm text-[#6B7280] leading-relaxed mb-3 line-clamp-2">
            {design.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm py-3 border-t border-[#E8E6E3]">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#6B7280] mb-1">Fabric</p>
            <p className="text-[#1A2332]">{design.fabric}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-[#6B7280] mb-1">Price</p>
            <p className="text-xl text-[#1A2332]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              ${design.estimatedPrice}
            </p>
          </div>
        </div>

        {showActions && design.status === 'demand-building' && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart?.();
            }}
            disabled={hasPreOrdered}
            className={`w-full py-3.5 rounded-full transition-all duration-300 ${
              hasPreOrdered
                ? 'bg-[#E8F4EF] text-[#2D7F5F] border border-[#2D7F5F]/20 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#F2A59D] to-[#FFCDB8] text-[#1A2332] hover:shadow-lg hover:scale-[1.02]'
            }`}
          >
            {hasPreOrdered ? 'Added to Cart ✓' : 'Add to Pre-Book Cart'}
          </button>
        )}

        {design.status === 'approved' && (
          <div className="bg-[#E8F4EF] border border-[#2D7F5F]/20 rounded-xl p-4 text-center">
            <p className="text-sm text-[#2D7F5F]">
              ✓ In Production — Arrives in {design.estimatedDeliveryDays} days
            </p>
          </div>
        )}

        {design.status === 'dropped' && (
          <div className="bg-[#F9EFEF] border border-[#D4A5A5]/30 rounded-xl p-4 text-center">
            <p className="text-sm text-[#D4A5A5]">
              This design didn't meet demand
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
