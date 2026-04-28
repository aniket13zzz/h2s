import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle, CheckCircle, AlertCircle, TrendingUp, Zap, Target, Activity, BarChart3 } from 'lucide-react';
import { FairnessResults, DataRow } from '../utils/fairnessMetrics';

interface DashboardProps {
  fairnessResults: FairnessResults;
  correlations: { feature: string; correlation: number }[];
  data: DataRow[];
  sensitiveAttribute: string;
  targetColumn: string;
}

export default function Dashboard({
  fairnessResults,
  correlations,
  data
}: DashboardProps) {
  const { groupMetrics, disparateImpact, demographicParityDiff, biasScore, biasLevel } = fairnessResults;

  const chartData = groupMetrics.map(g => ({
    group: g.group,
    selectionRate: parseFloat((g.selectionRate * 100).toFixed(1)),
    count: g.total
  }));

  const getBiasGradient = (level: string) => {
    switch (level) {
      case 'Fair': return 'from-green-600 to-emerald-600';
      case 'Moderate': return 'from-yellow-600 to-orange-600';
      case 'Biased': return 'from-red-600 to-pink-600';
      default: return 'from-gray-600 to-gray-700';
    }
  };

  const getBiasIcon = (level: string) => {
    switch (level) {
      case 'Fair': return <CheckCircle className="w-10 h-10" />;
      case 'Moderate': return <AlertCircle className="w-10 h-10" />;
      case 'Biased': return <AlertTriangle className="w-10 h-10" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Metrics Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Bias Score - Hero Card */}
        <div className="md:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-white/10 p-8 backdrop-blur-xl shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-full blur-3xl" />
          
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-purple-300 text-sm font-medium mb-1">Overall Bias Score</p>
                <div className="flex items-baseline gap-3">
                  <p className="text-7xl font-black text-white">{biasScore}</p>
                  <span className="text-white/60 text-2xl font-semibold">/100</span>
                </div>
              </div>
              <div className={`p-4 rounded-2xl bg-gradient-to-br ${getBiasGradient(biasLevel)} shadow-lg`}>
                {getBiasIcon(biasLevel)}
              </div>
            </div>
            
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${getBiasGradient(biasLevel)} text-white font-bold text-sm`}>
              <Zap className="w-4 h-4" />
              {biasLevel} System
            </div>
            
            {/* Progress Bar */}
            <div className="mt-6 h-3 bg-black/40 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${getBiasGradient(biasLevel)} transition-all duration-1000`}
                style={{ width: `${biasScore}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-white/60">
              <span>Fair (0-20)</span>
              <span>Moderate (20-50)</span>
              <span>Biased (50-100)</span>
            </div>
          </div>
        </div>

        {/* Disparate Impact */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900/40 to-cyan-900/40 border border-blue-500/20 p-6 backdrop-blur-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
          
          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <p className="text-blue-300 text-sm font-semibold">Disparate Impact</p>
              {disparateImpact >= 0.8 ? (
                <CheckCircle className="w-6 h-6 text-green-400" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-red-400" />
              )}
            </div>
            
            <p className="text-5xl font-black text-white mb-2">
              {(disparateImpact * 100).toFixed(0)}%
            </p>
            
            <div className="flex items-center gap-2 text-xs">
              <div className={`px-2 py-1 rounded-full ${disparateImpact >= 0.8 ? 'bg-green-600/20 text-green-300 border border-green-500/30' : 'bg-red-600/20 text-red-300 border border-red-500/30'}`}>
                {disparateImpact >= 0.8 ? 'PASS' : 'FAIL'}
              </div>
              <span className="text-white/60">EEOC ≥80%</span>
            </div>
            
            <div className="mt-4 h-2 bg-black/40 rounded-full overflow-hidden">
              <div 
                className={`h-full ${disparateImpact >= 0.8 ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-red-500 to-pink-500'}`}
                style={{ width: `${Math.min(100, disparateImpact * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Demographic Parity */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/20 p-6 backdrop-blur-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
          
          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <p className="text-purple-300 text-sm font-semibold">Parity Gap</p>
              {demographicParityDiff < 0.1 ? (
                <CheckCircle className="w-6 h-6 text-green-400" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-yellow-400" />
              )}
            </div>
            
            <p className="text-5xl font-black text-white mb-2">
              {(demographicParityDiff * 100).toFixed(1)}<span className="text-2xl text-white/60">pp</span>
            </p>
            
            <div className="flex items-center gap-2 text-xs">
              <div className={`px-2 py-1 rounded-full ${demographicParityDiff < 0.1 ? 'bg-green-600/20 text-green-300 border border-green-500/30' : 'bg-yellow-600/20 text-yellow-300 border border-yellow-500/30'}`}>
                {demographicParityDiff < 0.1 ? 'GOOD' : 'REVIEW'}
              </div>
              <span className="text-white/60">Target &lt;10pp</span>
            </div>
            
            <div className="mt-4 h-2 bg-black/40 rounded-full overflow-hidden">
              <div 
                className={`h-full ${demographicParityDiff < 0.1 ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-yellow-500 to-orange-500'}`}
                style={{ width: `${Math.min(100, (demographicParityDiff * 1000))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Selection Rate Chart */}
        <div className="lg:col-span-2 rounded-3xl bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-white/10 p-8 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Selection Rate by Group</h2>
              <p className="text-white/60 text-sm">Comparing outcomes across protected groups</p>
            </div>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <defs>
                  <linearGradient id="barGradient1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={1} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0.8} />
                  </linearGradient>
                  <linearGradient id="barGradient2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ec4899" stopOpacity={1} />
                    <stop offset="100%" stopColor="#f472b6" stopOpacity={0.8} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="group" 
                  stroke="rgba(255,255,255,0.6)"
                  style={{ fill: 'rgba(255,255,255,0.8)', fontSize: '14px', fontWeight: '600' }}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.6)"
                  style={{ fill: 'rgba(255,255,255,0.8)', fontSize: '12px' }}
                  label={{ value: 'Selection Rate (%)', angle: -90, position: 'insideLeft', style: { fill: 'rgba(255,255,255,0.8)' } }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    borderRadius: '12px',
                    padding: '12px',
                    color: '#fff',
                    backdropFilter: 'blur(10px)'
                  }}
                  cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}
                />
                <Legend 
                  wrapperStyle={{ color: '#fff', paddingTop: '20px' }} 
                  iconType="circle"
                />
                <Bar dataKey="selectionRate" name="Selection Rate (%)" radius={[8, 8, 0, 0]}>
                  {chartData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={`url(#barGradient${(index % 2) + 1})`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dataset Stats */}
        <div className="space-y-4">
          <div className="rounded-3xl bg-gradient-to-br from-green-900/40 to-emerald-900/40 border border-green-500/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <p className="text-green-300 text-sm font-semibold">Dataset Size</p>
            </div>
            <p className="text-4xl font-black text-white">{data.length.toLocaleString()}</p>
            <p className="text-green-300/80 text-sm mt-2">Total samples analyzed</p>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-orange-900/40 to-red-900/40 border border-orange-500/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl">
                <Target className="w-5 h-5 text-white" />
              </div>
              <p className="text-orange-300 text-sm font-semibold">Groups</p>
            </div>
            <p className="text-4xl font-black text-white">{groupMetrics.length}</p>
            <p className="text-orange-300/80 text-sm mt-2">Protected categories</p>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border border-cyan-500/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <p className="text-cyan-300 text-sm font-semibold">Overall Rate</p>
            </div>
            <p className="text-4xl font-black text-white">{(fairnessResults.overallSelectionRate * 100).toFixed(1)}%</p>
            <p className="text-cyan-300/80 text-sm mt-2">Average selection</p>
          </div>
        </div>
      </div>

      {/* Group Statistics Table */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-white/10 p-8 backdrop-blur-xl shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">Detailed Group Statistics</h2>
        
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-gradient-to-r from-purple-900/30 to-blue-900/30">
                <th className="text-left px-6 py-4 text-white font-bold">Group</th>
                <th className="text-left px-6 py-4 text-white font-bold">Total Count</th>
                <th className="text-left px-6 py-4 text-white font-bold">Selected</th>
                <th className="text-left px-6 py-4 text-white font-bold">Selection Rate</th>
                <th className="text-left px-6 py-4 text-white font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {groupMetrics.map((group, idx) => (
                <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-white font-semibold">{group.group}</td>
                  <td className="px-6 py-4 text-white/80">{group.total}</td>
                  <td className="px-6 py-4 text-white/80">{group.selected}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-black/40 rounded-full overflow-hidden max-w-[100px]">
                        <div 
                          className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                          style={{ width: `${group.selectionRate * 100}%` }}
                        />
                      </div>
                      <span className="text-white font-mono">
                        {(group.selectionRate * 100).toFixed(2)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                      group.selectionRate >= 0.4 
                        ? 'bg-green-600/20 text-green-300 border border-green-500/30' 
                        : 'bg-red-600/20 text-red-300 border border-red-500/30'
                    }`}>
                      {group.selectionRate >= 0.4 ? '✓ Adequate' : '⚠ Low'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Correlations */}
      {correlations.length > 0 && (
        <div className="rounded-3xl bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-white/10 p-8 backdrop-blur-xl shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">Top Feature Correlations</h2>
          <p className="text-white/60 mb-6">Features most correlated with target outcome (potential proxy variables)</p>
          
          <div className="space-y-4">
            {correlations.slice(0, 5).map((corr, idx) => (
              <div key={idx} className="group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-semibold">{corr.feature}</span>
                  <span className="text-purple-400 font-mono text-sm">{(corr.correlation * 100).toFixed(1)}%</span>
                </div>
                <div className="h-3 bg-black/40 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 transition-all duration-500 group-hover:scale-x-105"
                    style={{ width: `${corr.correlation * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
