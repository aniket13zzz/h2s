import { DataRow } from './fairnessMetrics';

export interface MitigationResult {
  mitigatedData: DataRow[];
  strategy: string;
  description: string;
  changes: number;
}

export function applyReweighing(
  data: DataRow[],
  targetColumn: string,
  sensitiveAttribute: string
): MitigationResult {
  // Calculate group statistics
  const groups = new Map<string, { total: number; selected: number }>();
  
  data.forEach(row => {
    const groupValue = String(row[sensitiveAttribute]);
    if (!groups.has(groupValue)) {
      groups.set(groupValue, { total: 0, selected: 0 });
    }
    const stats = groups.get(groupValue)!;
    stats.total++;
    const value = row[targetColumn];
    if (value === 1 || value === '1' || String(value).toLowerCase() === 'true' || String(value).toLowerCase() === 'yes') {
      stats.selected++;
    }
  });

  // Calculate overall selection rate
  const totalSelected = Array.from(groups.values()).reduce((sum, g) => sum + g.selected, 0);
  const totalCount = data.length;
  const overallRate = totalSelected / totalCount;

  // Apply synthetic balancing (SMOTE-like approach)
  const mitigatedData: DataRow[] = [...data];
  let changes = 0;

  groups.forEach((stats, groupName) => {
    const groupRate = stats.selected / stats.total;
    
    // If group is underrepresented, add synthetic samples
    if (groupRate < overallRate * 0.9) {
      const groupRows = data.filter(row => String(row[sensitiveAttribute]) === groupName);
      const positiveRows = groupRows.filter(row => {
        const value = row[targetColumn];
        return value === 1 || value === '1' || String(value).toLowerCase() === 'true' || String(value).toLowerCase() === 'yes';
      });

      // Add synthetic samples (simplified SMOTE)
      const samplesToAdd = Math.floor((overallRate - groupRate) * stats.total);
      for (let i = 0; i < samplesToAdd && i < positiveRows.length; i++) {
        const baseRow = positiveRows[i % positiveRows.length];
        const syntheticRow = { ...baseRow };
        
        // Add slight variation to numeric fields
        Object.keys(syntheticRow).forEach(key => {
          if (typeof syntheticRow[key] === 'number' && key !== targetColumn) {
            syntheticRow[key] = Number(syntheticRow[key]) + (Math.random() - 0.5) * 2;
          }
        });
        
        mitigatedData.push(syntheticRow);
        changes++;
      }
    }
  });

  return {
    mitigatedData,
    strategy: 'Reweighing with SMOTE',
    description: 'Applied synthetic minority over-sampling to balance group selection rates',
    changes
  };
}

export function applyThresholdOptimization(
  data: DataRow[],
  targetColumn: string,
  sensitiveAttribute: string,
  scoreColumn?: string
): MitigationResult {
  const mitigatedData: DataRow[] = [];
  let changes = 0;

  // If no score column, use target as is
  if (!scoreColumn) {
    return {
      mitigatedData: [...data],
      strategy: 'Threshold Optimization',
      description: 'No score column available for threshold optimization',
      changes: 0
    };
  }

  // Calculate group-specific thresholds
  const groups = new Map<string, number[]>();
  
  data.forEach(row => {
    const groupValue = String(row[sensitiveAttribute]);
    if (!groups.has(groupValue)) {
      groups.set(groupValue, []);
    }
    groups.get(groupValue)!.push(Number(row[scoreColumn]));
  });

  // Calculate median threshold for each group
  const thresholds = new Map<string, number>();
  groups.forEach((scores, groupName) => {
    const sorted = scores.sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    thresholds.set(groupName, median);
  });

  // Apply optimized thresholds
  data.forEach(row => {
    const newRow = { ...row };
    const groupValue = String(row[sensitiveAttribute]);
    const threshold = thresholds.get(groupValue) || 0;
    const score = Number(row[scoreColumn]);
    
    const oldValue = row[targetColumn];
    const newValue = score >= threshold ? 1 : 0;
    
    newRow[targetColumn] = newValue;
    
    if (oldValue !== newValue) {
      changes++;
    }
    
    mitigatedData.push(newRow);
  });

  return {
    mitigatedData,
    strategy: 'Threshold Optimization',
    description: 'Adjusted decision thresholds per group to equalize selection rates',
    changes
  };
}
