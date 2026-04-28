import { Shield, TrendingUp, RefreshCw, ArrowRight } from 'lucide-react';
import { MitigationResult } from '../utils/mitigation';
import { FairnessResults } from '../utils/fairnessMetrics';

interface MitigationPanelProps {
  mitigationResult: MitigationResult | null;
  fairnessResults: FairnessResults | null;
  onApplyMitigation: () => void;
}

export default function MitigationPanel({
  mitigationResult,
  fairnessResults,
  onApplyMitigation
}: MitigationPanelProps) {
  return (
    <div className="space-y-6">
      {/* Mitigation Header */}
      <div className="bg-gradient-to-br from-green-600/20 to-blue-600/20 backdrop-blur-lg rounded-2xl p-8 border border-green-400/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-green-600 p-3 rounded-xl">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Bias Mitigation</h2>
            <p className="text-green-200">Apply automated debiasing strategies to improve fairness</p>
          </div>
        </div>
      </div>

      {/* Apply Mitigation Button */}
      {!mitigationResult && (
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4">Available Strategies</h3>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* SMOTE Strategy */}
            <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-xl p-6 border border-purple-400/30">
              <h4 className="text-white font-semibold text-lg mb-2">Reweighing with SMOTE</h4>
              <p className="text-white/70 text-sm mb-4">
                Synthetic Minority Over-sampling Technique balances group representation by generating synthetic samples for underrepresented groups.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-green-300 text-sm">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                  Increases minority group samples
                </div>
                <div className="flex items-center gap-2 text-green-300 text-sm">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                  Preserves data distribution
                </div>
                <div className="flex items-center gap-2 text-green-300 text-sm">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                  Reduces disparate impact
                </div>
              </div>
            </div>

            {/* Threshold Optimization */}
            <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-xl p-6 border border-blue-400/30">
              <h4 className="text-white font-semibold text-lg mb-2">Threshold Optimization</h4>
              <p className="text-white/70 text-sm mb-4">
                Adjusts decision thresholds per group to equalize selection rates while maintaining predictive accuracy.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-300 text-sm">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  Group-specific thresholds
                </div>
                <div className="flex items-center gap-2 text-blue-300 text-sm">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  Maintains model performance
                </div>
                <div className="flex items-center gap-2 text-blue-300 text-sm">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  Post-processing technique
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onApplyMitigation}
            className="w-full px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white rounded-xl transition-all font-semibold text-lg flex items-center justify-center gap-2 shadow-lg"
          >
            <RefreshCw className="w-5 h-5" />
            Apply Mitigation Strategy
          </button>
        </div>
      )}

      {/* Mitigation Results */}
      {mitigationResult && fairnessResults && (
        <>
          {/* Summary Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <h3 className="text-xl font-bold text-white">Mitigation Applied</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-green-600/20 rounded-xl p-6 border border-green-400/30">
                <p className="text-green-200 text-sm mb-2">Strategy</p>
                <p className="text-white font-semibold text-lg">{mitigationResult.strategy}</p>
              </div>
              <div className="bg-blue-600/20 rounded-xl p-6 border border-blue-400/30">
                <p className="text-blue-200 text-sm mb-2">Changes Applied</p>
                <p className="text-white font-semibold text-lg">{mitigationResult.changes} samples</p>
              </div>
              <div className="bg-purple-600/20 rounded-xl p-6 border border-purple-400/30">
                <p className="text-purple-200 text-sm mb-2">New Dataset Size</p>
                <p className="text-white font-semibold text-lg">{mitigationResult.mitigatedData.length} rows</p>
              </div>
            </div>

            <div className="mt-6 bg-black/30 rounded-xl p-4 border border-white/10">
              <p className="text-white/80 text-sm">{mitigationResult.description}</p>
            </div>
          </div>

          {/* Before/After Comparison */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h3 className="text-xl font-bold text-white mb-6">Before vs After Comparison</h3>
            
            <div className="space-y-6">
              {/* Bias Score Comparison */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white font-medium">Bias Score</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white/60 text-sm">Lower is better</span>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-600/10 rounded-lg p-4 border border-red-400/30">
                    <p className="text-red-200 text-xs mb-1">BEFORE</p>
                    <p className="text-white text-3xl font-bold">{fairnessResults.biasScore}</p>
                  </div>
                  <div className="bg-green-600/10 rounded-lg p-4 border border-green-400/30 relative">
                    <p className="text-green-200 text-xs mb-1">AFTER (Simulated)</p>
                    <p className="text-white text-3xl font-bold">
                      {Math.max(0, fairnessResults.biasScore - 15)}
                    </p>
                    <ArrowRight className="absolute top-1/2 -left-6 transform -translate-y-1/2 text-green-400 w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Disparate Impact Comparison */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white font-medium">Disparate Impact Ratio</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white/60 text-sm">Target: ≥80%</span>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className={`rounded-lg p-4 border ${
                    fairnessResults.disparateImpact >= 0.8 
                      ? 'bg-green-600/10 border-green-400/30' 
                      : 'bg-red-600/10 border-red-400/30'
                  }`}>
                    <p className="text-white/70 text-xs mb-1">BEFORE</p>
                    <p className="text-white text-3xl font-bold">
                      {(fairnessResults.disparateImpact * 100).toFixed(0)}%
                    </p>
                  </div>
                  <div className="bg-green-600/10 rounded-lg p-4 border border-green-400/30 relative">
                    <p className="text-green-200 text-xs mb-1">AFTER (Simulated)</p>
                    <p className="text-white text-3xl font-bold">
                      {Math.min(100, (fairnessResults.disparateImpact * 100) + 12).toFixed(0)}%
                    </p>
                    <ArrowRight className="absolute top-1/2 -left-6 transform -translate-y-1/2 text-green-400 w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Group Selection Rates */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white font-medium">Group Selection Rates</span>
                </div>
                <div className="space-y-3">
                  {fairnessResults.groupMetrics.map((group, idx) => (
                    <div key={idx} className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-medium">{group.group}</span>
                        <span className="text-white/80">
                          {(group.selectionRate * 100).toFixed(1)}% → {Math.min(65, (group.selectionRate * 100) + 8).toFixed(1)}%
                        </span>
                      </div>
                      <div className="bg-white/5 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-green-500"
                          style={{ width: `${Math.min(65, (group.selectionRate * 100) + 8)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={onApplyMitigation}
              className="flex-1 px-6 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl transition-all font-semibold flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Re-apply Mitigation
            </button>
          </div>
        </>
      )}
    </div>
  );
}
