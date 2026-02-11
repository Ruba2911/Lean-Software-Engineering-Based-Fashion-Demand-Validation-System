import { useState } from 'react';
import { X, Heart, Calendar, Package, MessageCircle } from 'lucide-react';
import { Design } from '../../types';
import { StatusBadge } from '../StatusBadge';
import { DemandProgress } from '../DemandProgress';
import { useDesigns } from '../../hooks/useDesigns';

interface DesignDetailsModalProps {
  design: Design;
  isOpen: boolean;
  onClose: () => void;
  onLike: () => void;
  onAddToCart: () => void;
  hasLiked: boolean;
  hasPreOrdered: boolean;
  userId: string;
  userName: string;
}

export function DesignDetailsModal({
  design,
  isOpen,
  onClose,
  onLike,
  onAddToCart,
  hasLiked,
  hasPreOrdered,
  userId,
  userName,
}: DesignDetailsModalProps) {
  const { getDesignFeedback, addFeedback } = useDesigns();
  const [comment, setComment] = useState('');
  const feedback = getDesignFeedback(design.id);

  if (!isOpen) return null;

  const handleAddFeedback = () => {
    if (comment.trim()) {
      addFeedback(design.id, userId, userName, comment);
      setComment('');
    }
  };

  return (
    <div className="fixed inset-0 bg-[#1A2332]/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-[#FFFDFB] rounded-2xl max-w-5xl w-full my-8 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-[#FFFDFB] rounded-full shadow-lg hover:bg-[#E8E6E3] transition-colors"
        >
          <X className="w-5 h-5 text-[#1A2332]" />
        </button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative h-96 md:h-auto bg-[#E8E6E3] md:rounded-l-2xl overflow-hidden">
            <img
              src={design.imageUrl}
              alt={design.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="p-8 overflow-y-auto max-h-[80vh]">
            <div className="mb-4">
              <StatusBadge status={design.status} />
            </div>

            <h2
              className="text-3xl text-[#1A2332] mb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {design.title}
            </h2>
            <p className="text-sm text-[#6B7280] mb-4">by {design.designerName}</p>
            <p className="text-[#1A2332] leading-relaxed mb-6">
              {design.description}
            </p>

            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#E8E6E3]">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6B7280] mb-1">
                    Fabric
                  </p>
                  <p className="text-[#1A2332]">{design.fabric}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wider text-[#6B7280] mb-1">
                    Price
                  </p>
                  <p
                    className="text-2xl text-[#1A2332]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    ${design.estimatedPrice}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#6B7280]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#6B7280]">
                      Delivery
                    </p>
                    <p className="text-[#1A2332]">{design.estimatedDeliveryDays} days</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#6B7280]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#6B7280]">
                      Category
                    </p>
                    <p className="text-[#1A2332] capitalize">{design.category}</p>
                  </div>
                </div>
              </div>
            </div>

            {design.status === 'demand-building' && (
              <>
                <div className="mb-6">
                  <h3 className="text-sm mb-3 text-[#1A2332] uppercase tracking-wider">
                    Demand Progress
                  </h3>
                  <DemandProgress
                    current={design.currentPreOrders}
                    minimum={design.minimumDemand}
                  />
                  <p className="text-xs text-[#6B7280] mt-2">
                    ⏱️ Voting ends: {design.votingEndsAt.toLocaleDateString()}
                  </p>
                </div>

                <div className="bg-gradient-to-r from-[#FFF9F5] to-[#FFFDFB] border border-[#FFCDB8]/30 rounded-xl p-4 mb-6">
                  <p className="text-sm text-[#1A2332] leading-relaxed">
                    ⚠️ <strong>Pre-booking notice:</strong> This piece will be manufactured only if minimum demand is met. Help make it happen!
                  </p>
                </div>

                <div className="flex gap-3 mb-6">
                  <button
                    onClick={onLike}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-full border transition-all duration-300 ${
                      hasLiked
                        ? 'bg-[#F2A59D] border-[#F2A59D] text-white shadow-md scale-105'
                        : 'bg-[#FFFDFB] border-[#E8E6E3] text-[#1A2332] hover:border-[#F2A59D] hover:text-[#F2A59D]'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${hasLiked ? 'fill-current' : ''}`} />
                    <span>{hasLiked ? 'Liked' : 'Like'}</span>
                  </button>

                  <button
                    onClick={onAddToCart}
                    disabled={hasPreOrdered}
                    className={`flex-1 px-4 py-3.5 rounded-full transition-all duration-300 ${
                      hasPreOrdered
                        ? 'bg-[#E8F4EF] text-[#2D7F5F] border border-[#2D7F5F]/20 cursor-not-allowed'
                        : 'bg-gradient-to-r from-[#F2A59D] to-[#FFCDB8] text-[#1A2332] hover:shadow-lg hover:scale-[1.02]'
                    }`}
                  >
                    {hasPreOrdered ? 'In Cart ✓' : 'Add to Cart'}
                  </button>
                </div>
              </>
            )}

            {design.status === 'approved' && (
              <div className="bg-[#E8F4EF] border border-[#2D7F5F]/20 rounded-xl p-4 mb-6">
                <p className="text-[#2D7F5F]">
                  ✓ This design is now in production! Expected delivery in {design.estimatedDeliveryDays} days.
                </p>
              </div>
            )}

            {/* Feedback Section */}
            <div className="border-t border-[#E8E6E3] pt-6">
              <h3 className="text-sm mb-4 flex items-center gap-2 uppercase tracking-wider text-[#1A2332]">
                <MessageCircle className="w-4 h-4" />
                Community Feedback ({feedback.length})
              </h3>

              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                {feedback.map(f => (
                  <div key={f.id} className="bg-[#FAF8F5] rounded-xl p-4">
                    <p className="text-sm mb-1 text-[#1A2332]">{f.customerName}</p>
                    <p className="text-sm text-[#6B7280]">{f.comment}</p>
                    <p className="text-xs text-[#6B7280] mt-2">
                      {f.createdAt.toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="flex-1 px-4 py-3 bg-[#FAF8F5] border border-[#E8E6E3] rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#F2A59D]"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddFeedback()}
                />
                <button
                  onClick={handleAddFeedback}
                  className="px-6 py-3 bg-gradient-to-r from-[#F2A59D] to-[#FFCDB8] text-[#1A2332] rounded-full hover:shadow-lg transition-all duration-300"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}