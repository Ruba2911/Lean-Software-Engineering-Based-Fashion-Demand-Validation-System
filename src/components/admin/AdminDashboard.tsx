import { useState } from 'react';
import { User, Design, ProductionBatch } from '../../types';
import { CheckCircle, XCircle, Package, TrendingDown, BarChart3 } from 'lucide-react';
import { ProductionApprovalCard } from './ProductionApprovalCard';
import { ReportsPanel } from './ReportsPanel';

interface AdminDashboardProps {
  user: User;
  designs: Design[];
  onApproveDesign: (designId: string, batchSize: number) => void;
  onDropDesign: (designId: string) => void;
}

export function AdminDashboard({
  user,
  designs,
  onApproveDesign,
  onDropDesign,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'reports'>('pending');

  const pendingDesigns = designs.filter(d => 
    d.status === 'demand-building' && d.currentPreOrders >= d.minimumDemand * 0.8
  );
  
  const approvedDesigns = designs.filter(d => d.status === 'approved');
  const droppedDesigns = designs.filter(d => d.status === 'dropped');
  
  const totalWasteReduction = designs.length > 0
    ? Math.round((1 - (approvedDesigns.length / designs.length)) * 100)
    : 0;

  const demandSuccessRate = designs.filter(d => d.status !== 'demand-building').length > 0
    ? Math.round((approvedDesigns.length / designs.filter(d => d.status !== 'demand-building').length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div>
            <h1 className="text-2xl mb-1">Admin Dashboard</h1>
            <p className="text-gray-600">
              Lean production control - Approve only validated demand
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Package className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending Review</p>
                <p className="text-2xl">{pendingDesigns.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">In Production</p>
                <p className="text-2xl">{approvedDesigns.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <TrendingDown className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Waste Reduction</p>
                <p className="text-2xl">{totalWasteReduction}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Success Rate</p>
                <p className="text-2xl">{demandSuccessRate}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lean Principles Banner */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <h3 className="text-sm mb-2 text-green-900">
            Lean Manufacturing Principles
          </h3>
          <ul className="text-sm text-green-800 space-y-1">
            <li>• Only produce what has validated customer demand</li>
            <li>• Start with small-batch production, scale if demand increases</li>
            <li>• Continuous improvement based on customer feedback</li>
            <li>• Eliminate waste by preventing overproduction</li>
          </ul>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'pending'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Pending Approval ({pendingDesigns.length})
          </button>
          <button
            onClick={() => setActiveTab('approved')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'approved'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            In Production ({approvedDesigns.length})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'reports'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Reports & Analytics
          </button>
        </div>

        {/* Pending Designs */}
        {activeTab === 'pending' && (
          <div className="space-y-4">
            {pendingDesigns.length === 0 && (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <p className="text-gray-500">No designs pending approval at this time</p>
                <p className="text-sm text-gray-400 mt-1">
                  Designs will appear here when they reach 80% of minimum demand
                </p>
              </div>
            )}
            {pendingDesigns.map(design => (
              <ProductionApprovalCard
                key={design.id}
                design={design}
                onApprove={onApproveDesign}
                onDrop={onDropDesign}
              />
            ))}
          </div>
        )}

        {/* Approved Designs */}
        {activeTab === 'approved' && (
          <div className="space-y-4">
            {approvedDesigns.length === 0 && (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <p className="text-gray-500">No designs in production yet</p>
              </div>
            )}
            {approvedDesigns.map(design => (
              <div key={design.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
                <div className="flex gap-4">
                  <div className="w-24 h-24 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden">
                    <img
                      src={design.imageUrl}
                      alt={design.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg mb-1">{design.title}</h3>
                        <p className="text-sm text-gray-600">by {design.designerName}</p>
                      </div>
                      <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        In Production
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Batch Size</p>
                        <p className="text-gray-800">{design.currentPreOrders} units</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Unit Price</p>
                        <p className="text-gray-800">${design.estimatedPrice}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Total Revenue</p>
                        <p className="text-gray-800 text-green-600">
                          ${(design.currentPreOrders * design.estimatedPrice).toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">Expected Completion</p>
                        <p className="text-gray-800">{design.estimatedDeliveryDays} days</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reports */}
        {activeTab === 'reports' && (
          <ReportsPanel
            designs={designs}
            approvedDesigns={approvedDesigns}
            droppedDesigns={droppedDesigns}
          />
        )}
      </div>
    </div>
  );
}
