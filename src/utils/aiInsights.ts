import { FairnessResults } from './fairnessMetrics';

export interface AIInsight {
  problem: string;
  explanation: string;
  suggestedFix: string;
  confidence: number;
  technicalDetails: {
    metric: string;
    value: number;
    threshold: number;
    status: 'pass' | 'warning' | 'fail';
  }[];
}

export function generateAIInsights(
  fairnessResults: FairnessResults,
  sensitiveAttribute: string,
  targetColumn: string
): AIInsight {
  const { disparateImpact, demographicParityDiff, biasScore, biasLevel, groupMetrics } = fairnessResults;

  // Determine primary issue
  let problem = '';
  let explanation = '';
  let suggestedFix = '';
  let confidence = 0;

  if (disparateImpact < 0.8) {
    problem = 'Disparate Impact Violation Detected';
    explanation = `The selection rate ratio between groups is ${(disparateImpact * 100).toFixed(1)}%, which fails the EEOC 80% Rule (legal threshold: ≥80%). `;
    
    const rates = groupMetrics.map(g => `${g.group}: ${(g.selectionRate * 100).toFixed(1)}%`).join(', ');
    explanation += `Group selection rates: ${rates}. This indicates systematic disadvantage for ${groupMetrics.reduce((min, g) => g.selectionRate < min.selectionRate ? g : min).group}.`;
    
    suggestedFix = 'Apply SMOTE (Synthetic Minority Over-sampling Technique) to balance representation, or use Reweighing to adjust instance weights. Consider threshold optimization to equalize selection rates across groups while maintaining predictive accuracy.';
    confidence = 0.92;
  } else if (demographicParityDiff > 0.1) {
    problem = 'Demographic Parity Gap Detected';
    explanation = `The selection rate difference between groups is ${(demographicParityDiff * 100).toFixed(1)} percentage points, exceeding the recommended 10% threshold. This suggests potential indirect discrimination through the ${targetColumn} decision process.`;
    
    suggestedFix = 'Implement preprocessing techniques like reweighing or disparate impact remover. Review features correlated with the sensitive attribute and consider removing proxy variables. Use calibrated classifiers with group-specific thresholds.';
    confidence = 0.85;
  } else if (biasLevel === 'Moderate') {
    problem = 'Moderate Bias Detected';
    explanation = `While not in severe violation, the system shows measurable bias (score: ${biasScore}/100). The ${sensitiveAttribute} attribute influences outcomes more than expected in a fair system. This may indicate subtle correlations or feature interactions that disadvantage certain groups.`;
    
    suggestedFix = 'Perform feature importance analysis to identify proxy variables. Apply fairness-aware machine learning techniques. Monitor ongoing performance with regular bias audits. Consider adversarial debiasing during model training.';
    confidence = 0.78;
  } else {
    problem = 'System Appears Fair';
    explanation = `The fairness metrics are within acceptable thresholds. Disparate impact ratio: ${(disparateImpact * 100).toFixed(1)}% (≥80% required), demographic parity difference: ${(demographicParityDiff * 100).toFixed(1)}pp (<10pp recommended). Bias score: ${biasScore}/100.`;
    
    suggestedFix = 'Continue monitoring fairness metrics in production. Implement continuous auditing pipelines. Document fairness testing procedures for compliance (EEOC, EU AI Act, NYC LL144). Consider expanding fairness assessment to additional protected attributes.';
    confidence = 0.88;
  }

  // Technical details
  const technicalDetails = [
    {
      metric: 'Disparate Impact Ratio',
      value: parseFloat((disparateImpact * 100).toFixed(1)),
      threshold: 80,
      status: disparateImpact >= 0.8 ? 'pass' : 'fail' as 'pass' | 'fail'
    },
    {
      metric: 'Demographic Parity Difference',
      value: parseFloat((demographicParityDiff * 100).toFixed(1)),
      threshold: 10,
      status: demographicParityDiff < 0.1 ? 'pass' : (demographicParityDiff < 0.2 ? 'warning' : 'fail') as 'pass' | 'warning' | 'fail'
    },
    {
      metric: 'Bias Score',
      value: biasScore,
      threshold: 50,
      status: biasScore < 20 ? 'pass' : (biasScore < 50 ? 'warning' : 'fail') as 'pass' | 'warning' | 'fail'
    }
  ];

  return {
    problem,
    explanation,
    suggestedFix,
    confidence,
    technicalDetails
  };
}

export function generateComplianceReport(
  fairnessResults: FairnessResults,
  sensitiveAttribute: string,
  targetColumn: string
): string {
  const { disparateImpact, demographicParityDiff } = fairnessResults;

  let report = '# FAIRNESS COMPLIANCE REPORT\n\n';
  report += `## Regulatory Framework Assessment\n\n`;
  
  // EEOC 80% Rule
  report += `### EEOC Four-Fifths Rule (80% Rule)\n`;
  report += `- **Status**: ${disparateImpact >= 0.8 ? '✓ PASS' : '✗ FAIL'}\n`;
  report += `- **Measured Ratio**: ${(disparateImpact * 100).toFixed(1)}%\n`;
  report += `- **Required**: ≥80%\n\n`;

  // EU AI Act
  report += `### EU AI Act (Article 10 - Data Governance)\n`;
  report += `- **Status**: ${demographicParityDiff < 0.1 ? '✓ COMPLIANT' : '⚠ REVIEW REQUIRED'}\n`;
  report += `- **Assessment**: ${demographicParityDiff < 0.1 ? 'Training data shows acceptable balance' : 'Potential data quality issues detected'}\n\n`;

  // NYC Local Law 144
  report += `### NYC Local Law 144 (Automated Employment Decision Tools)\n`;
  report += `- **Bias Audit**: ${disparateImpact >= 0.8 ? 'Completed - Acceptable' : 'Completed - Remediation Required'}\n`;
  report += `- **Sensitive Attribute**: ${sensitiveAttribute}\n`;
  report += `- **Target Outcome**: ${targetColumn}\n\n`;

  report += `## Recommendations\n\n`;
  if (disparateImpact < 0.8) {
    report += `1. Implement bias mitigation strategies before deployment\n`;
    report += `2. Consider fairness-aware algorithms (reweighing, threshold optimization)\n`;
    report += `3. Document remediation efforts for legal compliance\n`;
  } else {
    report += `1. Continue regular fairness monitoring\n`;
    report += `2. Maintain audit documentation\n`;
    report += `3. Implement continuous testing pipeline\n`;
  }

  return report;
}
