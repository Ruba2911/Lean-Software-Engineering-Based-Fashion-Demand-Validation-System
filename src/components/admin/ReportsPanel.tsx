import { Design } from '../../types';
import { TrendingUp, TrendingDown, DollarSign, Package } from 'lucide-react';

interface ReportsPanelProps {
  designs: Design[];
  approvedDesigns: Design[];
  droppedDesigns: Design[];
}

export function ReportsPanel({ designs, approvedDesigns, droppedDesigns }: ReportsPanelProps) {
  const totalDesigns = designs.length;
  const wasteReduction = totalDesigns > 0
    ? Math.round((droppedDesigns.length / totalDesigns) * 100)
    : 0;

  const completedVoting = designs.filter(d => d.status !== 'demand-building');
  const successRate = completedVoting.length > 0
    ? Math.round((approvedDesigns.length / completedVoting.length) * 100)
    : 0;

  const totalRevenue = approvedDesigns.reduce(
    (sum, d) => sum + (d.currentPreOrders * d.estimatedPrice),
    0
  );

  const totalCost = approvedDesigns.reduce(
    (sum, d) => sum + (d.currentPreOrders * d.costEstimate),
    0
  );

  const totalProfit = totalRevenue - totalCost;

  const totalUnitsProduced = approvedDesigns.reduce((sum, d) => sum + d.currentPreOrders, 0);
  const totalUnitsDropped = droppedDesigns.reduce((sum, d) => sum + d.currentPreOrders, 0);
  const unitsSaved = totalUnitsDropped;

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/5 rounded-lg p-5 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-[#D4FF00]" />
            <h3 className="text-sm text-white/60">Demand Success Rate</h3>
          </div>
          <p className="text-3xl text-[#D4FF00]">{successRate}%</p>
          <p className="text-xs text-white/40 mt-1">
            {approvedDesigns.length} of {completedVoting.length} validated
          </p>
        </div>

        <div className="bg-white/5 rounded-lg p-5 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-[#D4FF00]" />
            <h3 className="text-sm text-white/60">Waste Prevention</h3>
          </div>
          <p className="text-3xl text-[#D4FF00]">{unitsSaved}</p>
          <p className="text-xs text-white/40 mt-1">
            Units saved from overproduction
          </p>
        </div>

        <div className="bg-white/5 rounded-lg p-5 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-[#D4FF00]" />
            <h3 className="text-sm text-white/60">Total Profit</h3>
          </div>
          <p className="text-3xl text-[#D4FF00]">${totalProfit.toLocaleString()}</p>
          <p className="text-xs text-white/40 mt-1">
            From {approvedDesigns.length} approved designs
          </p>
        </div>

        <div className="bg-white/5 rounded-lg p-5 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-5 h-5 text-[#D4FF00]" />
            <h3 className="text-sm text-white/60">Units Produced</h3>
          </div>
          <p className="text-3xl text-[#D4FF00]">{totalUnitsProduced}</p>
          <p className="text-xs text-white/40 mt-1">
            Small-batch lean production
          </p>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="bg-white/5 rounded-lg border border-white/10 p-6">
        <h3 className="text-lg mb-4 text-white">Financial Summary</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-white/10">
            <span className="text-white/60">Total Revenue</span>
            <span className="text-xl text-white">${totalRevenue.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b border-white/10">
            <span className="text-white/60">Total Production Cost</span>
            <span className="text-xl text-white">${totalCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b border-white/10">
            <span className="text-white/60">Net Profit</span>
            <span className="text-xl text-[#D4FF00]">${totalProfit.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/60">Profit Margin</span>
            <span className="text-xl text-[#D4FF00]">
              {totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : 0}%
            </span>
          </div>
        </div>
      </div>

      {/* Lean Impact Report */}
      <div className="bg-white/5 rounded-lg border border-white/10 p-6">
        <h3 className="text-lg mb-4 text-white">Lean Manufacturing Impact</h3>
        <div className="space-y-3">
          <div className="bg-[#D4FF00]/10 border border-[#D4FF00]/20 rounded-lg p-4">
            <h4 className="text-sm mb-2 text-[#D4FF00]">Waste Reduction</h4>
            <p className="text-sm text-white/80">
              Prevented production of <strong className="text-white">{unitsSaved} units</strong> that would not have sold,
              saving approximately <strong className="text-white">${(unitsSaved * 50).toLocaleString()}</strong> in potential waste.
            </p>
          </div>

          <div className="bg-[#D4FF00]/10 border border-[#D4FF00]/20 rounded-lg p-4">
            <h4 className="text-sm mb-2 text-[#D4FF00]">Customer-Driven Production</h4>
            <p className="text-sm text-white/80">
              <strong className="text-white">{successRate}%</strong> of completed designs met customer demand thresholds,
              ensuring production only for validated market needs.
            </p>
          </div>

          <div className="bg-[#D4FF00]/10 border border-[#D4FF00]/20 rounded-lg p-4">
            <h4 className="text-sm mb-2 text-[#D4FF00]">Continuous Improvement</h4>
            <p className="text-sm text-white/80">
              <strong className="text-white">{droppedDesigns.length} designs</strong> provided valuable market feedback
              for future iterations and improved customer understanding.
            </p>
          </div>
        </div>
      </div>

      {/* Design Performance Table */}
      <div className="bg-white/5 rounded-lg border border-white/10 p-6">
        <h3 className="text-lg mb-4 text-white">Design Performance Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-white/5 border-b">
              <tr>
                <th className="text-left p-3 text-white/60">Design</th>
                <th className="text-left p-3 text-white/60">Status</th>
                <th className="text-right p-3 text-white/60">Pre-Orders</th>
                <th className="text-right p-3 text-white/60">Revenue</th>
                <th className="text-right p-3 text-white/60">Profit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {approvedDesigns.map(design => {
                const revenue = design.currentPreOrders * design.estimatedPrice;
                const cost = design.currentPreOrders * design.costEstimate;
                const profit = revenue - cost;
                
                return (
                  <tr key={design.id} className="hover:bg-white/5">
                    <td className="p-3 text-white">{design.title}</td>
                    <td className="p-3">
                      <span className="bg-[#D4FF00]/20 text-[#D4FF00] px-2 py-1 rounded text-xs">
                        Approved
                      </span>
                    </td>
                    <td className="p-3 text-right text-white">{design.currentPreOrders}</td>
                    <td className="p-3 text-right text-white">${revenue.toLocaleString()}</td>
                    <td className="p-3 text-right text-[#D4FF00]">${profit.toLocaleString()}</td>
                  </tr>
                );
              })}
              {droppedDesigns.map(design => (
                <tr key={design.id} className="hover:bg-white/5">
                  <td className="p-3 text-white/60">{design.title}</td>
                  <td className="p-3">
                    <span className="bg-white/10 text-white/60 px-2 py-1 rounded text-xs">
                      Dropped
                    </span>
                  </td>
                  <td className="p-3 text-right text-white/60">{design.currentPreOrders}</td>
                  <td className="p-3 text-right text-white/60">—</td>
                  <td className="p-3 text-right text-white/60">—</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
