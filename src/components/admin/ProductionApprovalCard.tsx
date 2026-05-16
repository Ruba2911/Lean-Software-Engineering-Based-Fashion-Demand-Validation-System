import { useState } from 'react';
import { Design } from '../../types';
import { CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { DemandProgress } from '../DemandProgress';

interface ProductionApprovalCardProps {
  design: Design;
  onApprove: (designId: string, batchSize: number) => void;
  onDrop: (designId: string) => void;
}

export function ProductionApprovalCard({ design, onApprove, onDrop }: ProductionApprovalCardProps) {
  const [batchSize, setBatchSize] = useState(design.currentPreOrders);
  const [showConfirm, setShowConfirm] = useState<'approve' | 'drop' | null>(null);

  const estimatedRevenue = batchSize * design.estimatedPrice;
  const estimatedCost = batchSize * design.costEstimate;
  const estimatedProfit = estimatedRevenue - estimatedCost;
  const profitMargin = ((estimatedProfit / estimatedRevenue) * 100).toFixed(1);

  return (
    <div className="bg-white/5 rounded-lg border border-white/10 overflow-hidden">
      <div className="p-5">
        <div className="flex gap-4">
          {/* Image */}
          <div className="w-32 h-32 flex-shrink-0 bg-white/10 rounded-lg overflow-hidden">
            <img
              src={design.imageUrl}
              alt={design.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-3">
              <h3 className="text-lg mb-1 text-white">{design.title}</h3>
              <p className="text-sm text-white/60">by {design.designerName}</p>
              <p className="text-sm text-white/60 mt-1 line-clamp-2">{design.description}</p>
            </div>

            <div className="mb-4">
              <DemandProgress current={design.currentPreOrders} minimum={design.minimumDemand} />
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm mb-4">
              <div>
                <p className="text-white/60">Current Pre-Orders</p>
                <p className="text-white text-lg">{design.currentPreOrders}</p>
              </div>
              <div>
                <p className="text-white/60">Minimum Required</p>
                <p className="text-white text-lg">{design.minimumDemand}</p>
              </div>
              <div>
                <p className="text-white/60">Category</p>
                <p className="text-white capitalize">{design.category}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Batch Size Control */}
        <div className="border-t border-white/10 pt-4 mt-4">
          <h4 className="text-sm mb-3 text-white">Small-Batch Production Setup</h4>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2 text-white/60">
                Initial Batch Size (Lean Production)
              </label>
              <input
                type="number"
                value={batchSize}
                onChange={(e) => setBatchSize(Number(e.target.value))}
                min={design.currentPreOrders}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#D4FF00]"
              />
              <p className="text-xs text-white/40 mt-1">
                Start small, scale if demand increases
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Estimated Revenue:</span>
                <span className="text-white">${estimatedRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Estimated Cost:</span>
                <span className="text-white">${estimatedCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2">
                <span className="text-white/60">Estimated Profit:</span>
                <span className="text-[#D4FF00]">${estimatedProfit.toLocaleString()} ({profitMargin}%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {!showConfirm && (
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setShowConfirm('approve')}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#D4FF00] text-black rounded-lg hover:bg-white transition-colors"
            >
              <CheckCircle className="w-5 h-5" />
              Approve for Production
            </button>
            <button
              onClick={() => setShowConfirm('drop')}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600/80 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <XCircle className="w-5 h-5" />
              Drop Design
            </button>
          </div>
        )}

        {/* Confirmation */}
        {showConfirm === 'approve' && (
          <div className="mt-4 bg-[#D4FF00]/10 border border-[#D4FF00]/20 rounded-lg p-4">
            <p className="text-sm text-white mb-3">
              Confirm approval for production of {batchSize} units?
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  onApprove(design.id, batchSize);
                  setShowConfirm(null);
                }}
                className="flex-1 px-4 py-2 bg-[#D4FF00] text-black rounded-lg hover:bg-white"
              >
                Confirm Approval
              </button>
              <button
                onClick={() => setShowConfirm(null)}
                className="flex-1 px-4 py-2 border border-white/10 text-white rounded-lg hover:bg-white/10"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {showConfirm === 'drop' && (
          <div className="mt-4 bg-red-600/10 border border-red-600/20 rounded-lg p-4">
            <p className="text-sm text-white mb-3">
              Confirm dropping this design? Customers will be notified.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  onDrop(design.id);
                  setShowConfirm(null);
                }}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Confirm Drop
              </button>
              <button
                onClick={() => setShowConfirm(null)}
                className="flex-1 px-4 py-2 border border-white/10 text-white rounded-lg hover:bg-white/10"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
