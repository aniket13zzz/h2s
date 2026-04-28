import { Brain, Lightbulb, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import { AIInsight } from '../utils/aiInsights';

interface AIInsightsPanelProps {
  insight: AIInsight;
}

export default function AIInsightsPanel({ insight }: AIInsightsPanelProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pass': return 'text-green-400 bg-green-600/20 border-green-400/30';
      case 'warning': return 'text-yellow-400 bg-yellow-600/20 border-yellow-400/30';
      case 'fail': return 'text-red-400 bg-red-600/20 border-red-400/30';
      default: return 'text-gray-400 bg-gray-600/20 border-gray-400/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass': return <CheckCircle className="w-5 h-5" />;
      case 'warning': return <AlertCircle className="w-5 h-5" />;
      case 'fail': return <AlertTriangle className="w-5 h-5" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Analysis Header */}
      <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-lg rounded-2xl p-8 border border-purple-400/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-600 p-3 rounded-xl">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">AI-Powered Analysis</h2>
            <p className="text-purple-200">Automated fairness assessment and recommendations</p>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <div className="bg-white/20 rounded-full px-4 py-2">
            <span className="text-white text-sm font-semibold">
              Confidence: {(insight.confidence * 100).toFixed(0)}%
            </span>
          </div>
        </div>
      </div>

      {/* Problem Identification */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-yellow-400" />
          <h3 className="text-xl font-bold text-white">Problem Identified</h3>
        </div>
        <p className="text-2xl font-semibold text-white mb-4">{insight.problem}</p>
        <p className="text-white/80 leading-relaxed">{insight.explanation}</p>
      </div>

      {/* Technical Metrics */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
        <h3 className="text-xl font-bold text-white mb-6">Technical Metrics</h3>
        <div className="space-y-4">
          {insight.technicalDetails.map((detail, idx) => (
            <div key={idx} className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg border ${getStatusColor(detail.status)}`}>
                    {getStatusIcon(detail.status)}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{detail.metric}</p>
                    <p className="text-white/60 text-sm">
                      Threshold: {detail.metric.includes('Score') ? '<' : '≥'}{detail.threshold}{detail.metric.includes('Ratio') ? '%' : detail.metric.includes('Score') ? '/100' : 'pp'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-white">
                    {detail.value.toFixed(1)}{detail.metric.includes('Ratio') ? '%' : detail.metric.includes('Score') ? '' : 'pp'}
                  </p>
                  <span className={`text-xs font-semibold uppercase px-2 py-1 rounded ${getStatusColor(detail.status)}`}>
                    {detail.status}
                  </span>
                </div>
              </div>
              <div className="mt-3 bg-white/5 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full ${
                    detail.status === 'pass' 
                      ? 'bg-green-500' 
                      : detail.status === 'warning' 
                      ? 'bg-yellow-500' 
                      : 'bg-red-500'
                  }`}
                  style={{ 
                    width: `${Math.min(100, (detail.value / detail.threshold) * 100)}%` 
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Solutions */}
      <div className="bg-gradient-to-br from-blue-600/20 to-green-600/20 backdrop-blur-lg rounded-2xl p-8 border border-blue-400/30">
        <div className="flex items-center gap-3 mb-4">
          <Lightbulb className="w-6 h-6 text-yellow-300" />
          <h3 className="text-xl font-bold text-white">Recommended Solutions</h3>
        </div>
        <div className="bg-black/30 rounded-xl p-6 border border-white/10">
          <pre className="text-white/90 whitespace-pre-wrap font-mono text-sm leading-relaxed">
            {insight.suggestedFix}
          </pre>
        </div>
      </div>

      {/* Action Items */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
        <h3 className="text-xl font-bold text-white mb-4">Next Steps</h3>
        <div className="space-y-3">
          {[
            'Review the technical metrics and identify primary sources of bias',
            'Navigate to the Mitigation tab to apply automated debiasing strategies',
            'Re-evaluate fairness metrics after applying mitigation techniques',
            'Generate compliance report for regulatory documentation',
            'Implement continuous monitoring in production systems'
          ].map((step, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <p className="text-white/80">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
