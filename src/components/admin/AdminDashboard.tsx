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
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <div className="bg-[#0A0A0A] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl mb-1 text-white">Admin Dashboard</h1>
              <p className="text-white/60">
                Lean production control - Approve only validated demand
              </p>
            </div>
          </div>
        </div>
      </div>


      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/5 rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#D4FF00]/20 rounded-lg">
                <Package className="w-6 h-6 text-[#D4FF00]" />
              </div>
              <div>
                <p className="text-sm text-white/60">Pending Review</p>
                <p className="text-2xl text-white">{pendingDesigns.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#D4FF00]/20 rounded-lg">
                <CheckCircle className="w-6 h-6 text-[#D4FF00]" />
              </div>
              <div>
                <p className="text-sm text-white/60">In Production</p>
                <p className="text-2xl text-white">{approvedDesigns.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#D4FF00]/20 rounded-lg">
                <TrendingDown className="w-6 h-6 text-[#D4FF00]" />
              </div>
              <div>
                <p className="text-sm text-white/60">Waste Reduction</p>
                <p className="text-2xl text-white">{totalWasteReduction}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#D4FF00]/20 rounded-lg">
                <BarChart3 className="w-6 h-6 text-[#D4FF00]" />
              </div>
              <div>
                <p className="text-sm text-white/60">Success Rate</p>
                <p className="text-2xl text-white">{demandSuccessRate}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lean Principles Banner */}
        <div className="bg-[#D4FF00]/10 border border-[#D4FF00]/20 rounded-lg p-4 mb-6">
          <h3 className="text-sm mb-2 text-[#D4FF00]">
            Lean Manufacturing Principles
          </h3>
          <ul className="text-sm text-white/80 space-y-1">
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
                ? 'bg-[#D4FF00] text-black'
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            Pending Approval ({pendingDesigns.length})
          </button>
          <button
            onClick={() => setActiveTab('approved')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'approved'
                ? 'bg-[#D4FF00] text-black'
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            In Production ({approvedDesigns.length})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'reports'
                ? 'bg-[#D4FF00] text-black'
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            Reports & Analytics
          </button>
        </div>

        {/* Pending Designs */}
        {activeTab === 'pending' && (
          <div className="space-y-4">
            {pendingDesigns.length === 0 && (
              <div className="bg-white/5 rounded-lg border border-white/10 p-8 text-center">
                <p className="text-white/60">No designs pending approval at this time</p>
                <p className="text-sm text-white/40 mt-1">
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
              <div className="bg-white/5 rounded-lg border border-white/10 p-8 text-center">
                <p className="text-white/60">No designs in production yet</p>
              </div>
            )}
            {approvedDesigns.map(design => (
              <div key={design.id} className="bg-white/5 rounded-lg border border-white/10 p-5">
                <div className="flex gap-4">
                  <div className="w-24 h-24 flex-shrink-0 bg-white/10 rounded-lg overflow-hidden">
                    <img
                      src={design.imageUrl}
                      alt={design.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg mb-1 text-white">{design.title}</h3>
                        <p className="text-sm text-white/60">by {design.designerName}</p>
                      </div>
                      <div className="bg-[#D4FF00]/20 text-[#D4FF00] px-3 py-1 rounded-full text-sm">
                        In Production
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-white/60">Batch Size</p>
                        <p className="text-white">{design.currentPreOrders} units</p>
                      </div>
                      <div>
                        <p className="text-white/60">Unit Price</p>
                        <p className="text-white">${design.estimatedPrice}</p>
                      </div>
                      <div>
                        <p className="text-white/60">Total Revenue</p>
                        <p className="text-[#D4FF00]">
                          ${(design.currentPreOrders * design.estimatedPrice).toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-white/60">Expected Completion</p>
                        <p className="text-white">{design.estimatedDeliveryDays} days</p>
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
