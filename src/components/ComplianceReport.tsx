import { FileText, CheckCircle, AlertTriangle, Shield } from 'lucide-react';
import { FairnessResults } from '../utils/fairnessMetrics';
import { generateComplianceReport } from '../utils/aiInsights';

interface ComplianceReportProps {
  fairnessResults: FairnessResults;
  sensitiveAttribute: string;
  targetColumn: string;
}

export default function ComplianceReport({
  fairnessResults,
  sensitiveAttribute,
  targetColumn
}: ComplianceReportProps) {
  const { disparateImpact, demographicParityDiff, biasScore } = fairnessResults;

  const report = generateComplianceReport(fairnessResults, sensitiveAttribute, targetColumn);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-lg rounded-2xl p-8 border border-blue-400/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-600 p-3 rounded-xl">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Compliance Report</h2>
            <p className="text-blue-200">Regulatory framework assessment and documentation</p>
          </div>
        </div>
      </div>

      {/* Compliance Status Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* EEOC */}
        <div className={`rounded-2xl p-6 border backdrop-blur-lg ${
          disparateImpact >= 0.8 
            ? 'bg-green-600/20 border-green-400/30' 
            : 'bg-red-600/20 border-red-400/30'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            {disparateImpact >= 0.8 ? (
              <CheckCircle className="w-8 h-8 text-green-400" />
            ) : (
              <AlertTriangle className="w-8 h-8 text-red-400" />
            )}
            <h3 className="text-white font-bold text-lg">EEOC 80% Rule</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Status</span>
              <span className={`font-semibold ${
                disparateImpact >= 0.8 ? 'text-green-300' : 'text-red-300'
              }`}>
                {disparateImpact >= 0.8 ? 'PASS' : 'FAIL'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Ratio</span>
              <span className="text-white font-semibold">
                {(disparateImpact * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Required</span>
              <span className="text-white/70">≥80%</span>
            </div>
          </div>
        </div>

        {/* EU AI Act */}
        <div className={`rounded-2xl p-6 border backdrop-blur-lg ${
          demographicParityDiff < 0.1 
            ? 'bg-green-600/20 border-green-400/30' 
            : 'bg-yellow-600/20 border-yellow-400/30'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            {demographicParityDiff < 0.1 ? (
              <CheckCircle className="w-8 h-8 text-green-400" />
            ) : (
              <AlertTriangle className="w-8 h-8 text-yellow-400" />
            )}
            <h3 className="text-white font-bold text-lg">EU AI Act</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Status</span>
              <span className={`font-semibold ${
                demographicParityDiff < 0.1 ? 'text-green-300' : 'text-yellow-300'
              }`}>
                {demographicParityDiff < 0.1 ? 'COMPLIANT' : 'REVIEW'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Parity Gap</span>
              <span className="text-white font-semibold">
                {(demographicParityDiff * 100).toFixed(1)}pp
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Threshold</span>
              <span className="text-white/70">&lt;10pp</span>
            </div>
          </div>
        </div>

        {/* NYC LL144 */}
        <div className={`rounded-2xl p-6 border backdrop-blur-lg ${
          disparateImpact >= 0.8 && biasScore < 50
            ? 'bg-green-600/20 border-green-400/30' 
            : 'bg-orange-600/20 border-orange-400/30'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            {disparateImpact >= 0.8 && biasScore < 50 ? (
              <CheckCircle className="w-8 h-8 text-green-400" />
            ) : (
              <Shield className="w-8 h-8 text-orange-400" />
            )}
            <h3 className="text-white font-bold text-lg">NYC LL144</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Audit Status</span>
              <span className={`font-semibold ${
                disparateImpact >= 0.8 && biasScore < 50 ? 'text-green-300' : 'text-orange-300'
              }`}>
                {disparateImpact >= 0.8 && biasScore < 50 ? 'ACCEPTABLE' : 'REMEDIATION'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Bias Score</span>
              <span className="text-white font-semibold">
                {biasScore}/100
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Target</span>
              <span className="text-white/70">&lt;50</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Report */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
        <h3 className="text-xl font-bold text-white mb-6">Detailed Assessment</h3>
        <div className="bg-black/40 rounded-xl p-6 border border-white/10">
          <pre className="text-white/90 whitespace-pre-wrap font-mono text-sm leading-relaxed">
            {report}
          </pre>
        </div>
      </div>

      {/* Regulatory Framework Descriptions */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h4 className="text-white font-bold mb-3">EEOC Four-Fifths Rule</h4>
          <p className="text-white/70 text-sm leading-relaxed">
            The Equal Employment Opportunity Commission's 80% rule states that the selection rate for any group should be at least 80% of the rate for the group with the highest selection rate.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h4 className="text-white font-bold mb-3">EU AI Act (Article 10)</h4>
          <p className="text-white/70 text-sm leading-relaxed">
            Requires high-risk AI systems to be trained on datasets that are relevant, representative, and free from errors. Data governance must ensure fairness and prevent discrimination.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h4 className="text-white font-bold mb-3">NYC Local Law 144</h4>
          <p className="text-white/70 text-sm leading-relaxed">
            Requires employers using automated employment decision tools to conduct annual bias audits and publish results, with specific focus on race/ethnicity and gender impacts.
          </p>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-lg rounded-2xl p-8 border border-purple-400/30">
        <h3 className="text-xl font-bold text-white mb-4">Compliance Recommendations</h3>
        <div className="space-y-3">
          {disparateImpact < 0.8 && (
            <div className="flex items-start gap-3 bg-red-600/10 rounded-lg p-4 border border-red-400/30">
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-medium">Immediate Action Required</p>
                <p className="text-white/70 text-sm mt-1">
                  System fails EEOC 80% rule. Apply bias mitigation before deployment and document remediation efforts.
                </p>
              </div>
            </div>
          )}
          <div className="flex items-start gap-3 bg-blue-600/10 rounded-lg p-4 border border-blue-400/30">
            <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white font-medium">Maintain Documentation</p>
              <p className="text-white/70 text-sm mt-1">
                Keep records of all bias audits, mitigation strategies, and fairness metrics for regulatory compliance.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 bg-purple-600/10 rounded-lg p-4 border border-purple-400/30">
            <Shield className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white font-medium">Continuous Monitoring</p>
              <p className="text-white/70 text-sm mt-1">
                Implement ongoing fairness testing in production to detect and address bias drift over time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
