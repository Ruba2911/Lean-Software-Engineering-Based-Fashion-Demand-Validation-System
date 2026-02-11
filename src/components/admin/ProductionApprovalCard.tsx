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
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5">
        <div className="flex gap-4">
          {/* Image */}
          <div className="w-32 h-32 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={design.imageUrl}
              alt={design.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-3">
              <h3 className="text-lg mb-1">{design.title}</h3>
              <p className="text-sm text-gray-600">by {design.designerName}</p>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">{design.description}</p>
            </div>

            <div className="mb-4">
              <DemandProgress current={design.currentPreOrders} minimum={design.minimumDemand} />
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm mb-4">
              <div>
                <p className="text-gray-500">Current Pre-Orders</p>
                <p className="text-gray-800 text-lg">{design.currentPreOrders}</p>
              </div>
              <div>
                <p className="text-gray-500">Minimum Required</p>
                <p className="text-gray-800 text-lg">{design.minimumDemand}</p>
              </div>
              <div>
                <p className="text-gray-500">Category</p>
                <p className="text-gray-800 capitalize">{design.category}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Batch Size Control */}
        <div className="border-t pt-4 mt-4">
          <h4 className="text-sm mb-3 text-gray-700">Small-Batch Production Setup</h4>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2 text-gray-600">
                Initial Batch Size (Lean Production)
              </label>
              <input
                type="number"
                value={batchSize}
                onChange={(e) => setBatchSize(Number(e.target.value))}
                min={design.currentPreOrders}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Start small, scale if demand increases
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Estimated Revenue:</span>
                <span className="text-gray-800">${estimatedRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Estimated Cost:</span>
                <span className="text-gray-800">${estimatedCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="text-gray-600">Estimated Profit:</span>
                <span className="text-green-600">${estimatedProfit.toLocaleString()} ({profitMargin}%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {!showConfirm && (
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setShowConfirm('approve')}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <CheckCircle className="w-5 h-5" />
              Approve for Production
            </button>
            <button
              onClick={() => setShowConfirm('drop')}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <XCircle className="w-5 h-5" />
              Drop Design
            </button>
          </div>
        )}

        {/* Confirmation */}
        {showConfirm === 'approve' && (
          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-800 mb-3">
              Confirm approval for production of {batchSize} units?
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  onApprove(design.id, batchSize);
                  setShowConfirm(null);
                }}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Confirm Approval
              </button>
              <button
                onClick={() => setShowConfirm(null)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {showConfirm === 'drop' && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800 mb-3">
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
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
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
