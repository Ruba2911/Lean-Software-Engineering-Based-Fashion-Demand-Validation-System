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
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h3 className="text-sm text-gray-600">Demand Success Rate</h3>
          </div>
          <p className="text-3xl text-green-600">{successRate}%</p>
          <p className="text-xs text-gray-500 mt-1">
            {approvedDesigns.length} of {completedVoting.length} validated
          </p>
        </div>

        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-blue-600" />
            <h3 className="text-sm text-gray-600">Waste Prevention</h3>
          </div>
          <p className="text-3xl text-blue-600">{unitsSaved}</p>
          <p className="text-xs text-gray-500 mt-1">
            Units saved from overproduction
          </p>
        </div>

        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-purple-600" />
            <h3 className="text-sm text-gray-600">Total Profit</h3>
          </div>
          <p className="text-3xl text-purple-600">${totalProfit.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-1">
            From {approvedDesigns.length} approved designs
          </p>
        </div>

        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-5 h-5 text-orange-600" />
            <h3 className="text-sm text-gray-600">Units Produced</h3>
          </div>
          <p className="text-3xl text-orange-600">{totalUnitsProduced}</p>
          <p className="text-xs text-gray-500 mt-1">
            Small-batch lean production
          </p>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4">Financial Summary</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-600">Total Revenue</span>
            <span className="text-xl text-gray-800">${totalRevenue.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-600">Total Production Cost</span>
            <span className="text-xl text-gray-800">${totalCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-600">Net Profit</span>
            <span className="text-xl text-green-600">${totalProfit.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Profit Margin</span>
            <span className="text-xl text-green-600">
              {totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : 0}%
            </span>
          </div>
        </div>
      </div>

      {/* Lean Impact Report */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4">Lean Manufacturing Impact</h3>
        <div className="space-y-3">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="text-sm mb-2 text-green-900">Waste Reduction</h4>
            <p className="text-sm text-green-800">
              Prevented production of <strong>{unitsSaved} units</strong> that would not have sold,
              saving approximately <strong>${(unitsSaved * 50).toLocaleString()}</strong> in potential waste.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="text-sm mb-2 text-blue-900">Customer-Driven Production</h4>
            <p className="text-sm text-blue-800">
              <strong>{successRate}%</strong> of completed designs met customer demand thresholds,
              ensuring production only for validated market needs.
            </p>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h4 className="text-sm mb-2 text-purple-900">Continuous Improvement</h4>
            <p className="text-sm text-purple-800">
              <strong>{droppedDesigns.length} designs</strong> provided valuable market feedback
              for future iterations and improved customer understanding.
            </p>
          </div>
        </div>
      </div>

      {/* Design Performance Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4">Design Performance Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3 text-gray-600">Design</th>
                <th className="text-left p-3 text-gray-600">Status</th>
                <th className="text-right p-3 text-gray-600">Pre-Orders</th>
                <th className="text-right p-3 text-gray-600">Revenue</th>
                <th className="text-right p-3 text-gray-600">Profit</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {approvedDesigns.map(design => {
                const revenue = design.currentPreOrders * design.estimatedPrice;
                const cost = design.currentPreOrders * design.costEstimate;
                const profit = revenue - cost;
                
                return (
                  <tr key={design.id} className="hover:bg-gray-50">
                    <td className="p-3">{design.title}</td>
                    <td className="p-3">
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                        Approved
                      </span>
                    </td>
                    <td className="p-3 text-right">{design.currentPreOrders}</td>
                    <td className="p-3 text-right">${revenue.toLocaleString()}</td>
                    <td className="p-3 text-right text-green-600">${profit.toLocaleString()}</td>
                  </tr>
                );
              })}
              {droppedDesigns.map(design => (
                <tr key={design.id} className="hover:bg-gray-50">
                  <td className="p-3 text-gray-500">{design.title}</td>
                  <td className="p-3">
                    <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">
                      Dropped
                    </span>
                  </td>
                  <td className="p-3 text-right text-gray-500">{design.currentPreOrders}</td>
                  <td className="p-3 text-right text-gray-500">—</td>
                  <td className="p-3 text-right text-gray-500">—</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
