import { Design } from '../types';
import { StatusBadge } from './StatusBadge';
import { DemandProgress } from './DemandProgress';
import { Heart, Calendar, Package } from 'lucide-react';

interface DesignCardProps {
  design: Design;
  onLike?: () => void;
  onPreOrder?: () => void;
  onViewDetails?: () => void;
  hasLiked?: boolean;
  hasPreOrdered?: boolean;
  showActions?: boolean;
}

export function DesignCard({
  design,
  onLike,
  onPreOrder,
  onViewDetails,
  hasLiked = false,
  hasPreOrdered = false,
  showActions = true,
}: DesignCardProps) {
  const daysLeft = Math.ceil(
    (design.votingEndsAt.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div 
        className="relative h-64 bg-gray-200 cursor-pointer overflow-hidden"
        onClick={onViewDetails}
      >
        <img
          src={design.imageUrl}
          alt={design.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <StatusBadge status={design.status} size="sm" />
        </div>
      </div>
      
      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-lg mb-1 cursor-pointer hover:text-blue-600" onClick={onViewDetails}>
            {design.title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">{design.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-gray-500">Fabric:</span>
            <p className="text-gray-800">{design.fabric}</p>
          </div>
          <div>
            <span className="text-gray-500">Price:</span>
            <p className="text-gray-800">${design.estimatedPrice}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{design.estimatedDeliveryDays} days</span>
          </div>
          <div className="flex items-center gap-1">
            <Package className="w-4 h-4" />
            <span>Min: {design.minimumDemand}</span>
          </div>
        </div>

        {design.status === 'demand-building' && (
          <>
            <DemandProgress current={design.currentPreOrders} minimum={design.minimumDemand} />
            
            {daysLeft > 0 && (
              <p className="text-sm text-gray-500 text-center">
                {daysLeft} days left to reach minimum demand
              </p>
            )}
          </>
        )}

        {showActions && design.status === 'demand-building' && (
          <div className="flex gap-2 pt-2">
            <button
              onClick={onLike}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                hasLiked
                  ? 'bg-red-50 border-red-300 text-red-600 hover:bg-red-100'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${hasLiked ? 'fill-current' : ''}`} />
              <span>{hasLiked ? 'Liked' : 'Like'}</span>
              <span className="text-sm">({design.currentLikes})</span>
            </button>
            
            <button
              onClick={onPreOrder}
              disabled={hasPreOrdered}
              className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                hasPreOrdered
                  ? 'bg-green-100 text-green-700 border border-green-300 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {hasPreOrdered ? 'Pre-Ordered ✓' : 'Pre-Order'}
            </button>
          </div>
        )}

        {design.status === 'approved' && (
          <div className="pt-2">
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
              <p className="text-green-800 text-sm">
                ✓ In Production - Expected delivery in {design.estimatedDeliveryDays} days
              </p>
            </div>
          </div>
        )}

        {design.status === 'dropped' && (
          <div className="pt-2">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
              <p className="text-gray-600 text-sm">
                This design didn't meet minimum demand
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
