export interface DataRow {
  [key: string]: string | number;
}

export interface GroupMetrics {
  group: string;
  total: number;
  selected: number;
  selectionRate: number;
  truePositives?: number;
  falsePositives?: number;
  precision?: number;
}

export interface FairnessResults {
  groupMetrics: GroupMetrics[];
  disparateImpact: number;
  demographicParityDiff: number;
  biasScore: number;
  biasLevel: 'Fair' | 'Moderate' | 'Biased';
  overallSelectionRate: number;
}

export function calculateFairnessMetrics(
  data: DataRow[],
  targetColumn: string,
  sensitiveAttribute: string
): FairnessResults {
  // Group data by sensitive attribute
  const groups = new Map<string, DataRow[]>();
  
  data.forEach(row => {
    const groupValue = String(row[sensitiveAttribute]);
    if (!groups.has(groupValue)) {
      groups.set(groupValue, []);
    }
    groups.get(groupValue)!.push(row);
  });

  // Calculate metrics for each group
  const groupMetrics: GroupMetrics[] = [];
  
  groups.forEach((rows, groupName) => {
    const total = rows.length;
    const selected = rows.filter(row => {
      const value = row[targetColumn];
      return value === 1 || value === '1' || String(value).toLowerCase() === 'true' || String(value).toLowerCase() === 'yes';
    }).length;
    
    const selectionRate = total > 0 ? selected / total : 0;
    
    groupMetrics.push({
      group: groupName,
      total,
      selected,
      selectionRate
    });
  });

  // Calculate disparate impact (80% rule)
  const selectionRates = groupMetrics.map(g => g.selectionRate);
  const minRate = Math.min(...selectionRates);
  const maxRate = Math.max(...selectionRates);
  const disparateImpact = maxRate > 0 ? minRate / maxRate : 1;

  // Calculate demographic parity difference
  const demographicParityDiff = maxRate - minRate;

  // Calculate overall selection rate
  const totalSelected = groupMetrics.reduce((sum, g) => sum + g.selected, 0);
  const totalCount = groupMetrics.reduce((sum, g) => sum + g.total, 0);
  const overallSelectionRate = totalCount > 0 ? totalSelected / totalCount : 0;

  // Calculate bias score (0-100, where 0 is perfectly fair)
  let biasScore = 0;
  
  // Factor 1: Disparate Impact (weight: 60%)
  const diScore = Math.max(0, (0.8 - disparateImpact) / 0.8) * 60;
  
  // Factor 2: Demographic Parity (weight: 40%)
  const dpScore = Math.min(demographicParityDiff * 400, 40);
  
  biasScore = Math.min(100, Math.round(diScore + dpScore));

  // Determine bias level
  let biasLevel: 'Fair' | 'Moderate' | 'Biased';
  if (biasScore < 20) {
    biasLevel = 'Fair';
  } else if (biasScore < 50) {
    biasLevel = 'Moderate';
  } else {
    biasLevel = 'Biased';
  }

  return {
    groupMetrics,
    disparateImpact,
    demographicParityDiff,
    biasScore,
    biasLevel,
    overallSelectionRate
  };
}

export function calculateCorrelations(
  data: DataRow[],
  targetColumn: string
): { feature: string; correlation: number }[] {
  const numericColumns = Object.keys(data[0]).filter(col => {
    return col !== targetColumn && !isNaN(Number(data[0][col]));
  });

  const correlations = numericColumns.map(col => {
    const correlation = pearsonCorrelation(
      data.map(row => Number(row[col])),
      data.map(row => Number(row[targetColumn]))
    );
    
    return {
      feature: col,
      correlation: Math.abs(correlation)
    };
  });

  return correlations.sort((a, b) => b.correlation - a.correlation);
}

function pearsonCorrelation(x: number[], y: number[]): number {
  const n = x.length;
  if (n === 0) return 0;

  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
  const sumX2 = x.reduce((sum, xi) => sum + xi * xi, 0);
  const sumY2 = y.reduce((sum, yi) => sum + yi * yi, 0);

  const numerator = n * sumXY - sumX * sumY;
  const denominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));

  return denominator === 0 ? 0 : numerator / denominator;
}
