import { useState } from 'react';
import { User, Design, PreOrder } from '../../types';
import { DesignCard } from '../DesignCard';
import { DesignDetailsModal } from './DesignDetailsModal';
import { Bell, Gift, ShoppingBag, TrendingUp } from 'lucide-react';

interface CustomerDashboardProps {
  user: User;
  designs: Design[];
  preOrders: PreOrder[];
  onLike: (designId: string) => void;
  onPreOrder: (designId: string) => void;
  hasLiked: (designId: string) => boolean;
  hasPreOrdered: (designId: string) => boolean;
}

export function CustomerDashboard({
  user,
  designs,
  preOrders,
  onLike,
  onPreOrder,
  hasLiked,
  hasPreOrdered,
}: CustomerDashboardProps) {
  const [filter, setFilter] = useState<'all' | 'demand-building' | 'approved'>('all');
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null);

  const filteredDesigns = designs.filter(d => {
    if (d.status === 'dropped') return false;
    if (filter === 'all') return true;
    return d.status === filter;
  });

  const myOrders = preOrders.filter(po => po.customerId === user.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl mb-1">Welcome back, {user.name}!</h1>
              <p className="text-gray-600">
                Help shape the future of fashion by voting for designs you love
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
                <Gift className="w-5 h-5 text-purple-600" />
                <div className="text-right">
                  <p className="text-xs text-gray-600">Reward Points</p>
                  <p className="text-purple-600">{user.rewardPoints}</p>
                </div>
              </div>
              <button className="relative p-2 hover:bg-gray-100 rounded-lg">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Votes</p>
                <p className="text-2xl">
                  {designs.filter(d => hasLiked(d.id)).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pre-Orders</p>
                <p className="text-2xl">{myOrders.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Gift className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Next Reward</p>
                <p className="text-sm text-purple-600">
                  {500 - user.rewardPoints} points to 10% off
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="text-sm mb-2 text-blue-900">
            How It Works
          </h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Vote for designs you love - each vote helps reach production goals</li>
            <li>• Pre-order your favorites - only manufactured if minimum demand is met</li>
            <li>• Earn reward points for participation - redeem for discounts</li>
            <li>• Get notified when designs are approved or if alternatives are suggested</li>
          </ul>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            All Designs
          </button>
          <button
            onClick={() => setFilter('demand-building')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'demand-building'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Vote Now
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'approved'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            In Production
          </button>
        </div>

        {/* Design Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDesigns.map(design => (
            <DesignCard
              key={design.id}
              design={design}
              onLike={() => onLike(design.id)}
              onPreOrder={() => onPreOrder(design.id)}
              onViewDetails={() => setSelectedDesign(design)}
              hasLiked={hasLiked(design.id)}
              hasPreOrdered={hasPreOrdered(design.id)}
              showActions={true}
            />
          ))}
        </div>

        {filteredDesigns.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No designs found in this category</p>
          </div>
        )}
      </div>

      {/* Design Details Modal */}
      {selectedDesign && (
        <DesignDetailsModal
          design={selectedDesign}
          isOpen={!!selectedDesign}
          onClose={() => setSelectedDesign(null)}
          onLike={() => onLike(selectedDesign.id)}
          onPreOrder={() => onPreOrder(selectedDesign.id)}
          hasLiked={hasLiked(selectedDesign.id)}
          hasPreOrdered={hasPreOrdered(selectedDesign.id)}
          userId={user.id}
          userName={user.name}
        />
      )}
    </div>
  );
}
