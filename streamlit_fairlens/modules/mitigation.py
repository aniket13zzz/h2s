"""
Bias Mitigation Module
"""

import pandas as pd
import numpy as np
from typing import Dict, Tuple
from imblearn.over_sampling import SMOTE
from sklearn.utils import resample


def apply_mitigation(
    df: pd.DataFrame,
    target_column: str,
    sensitive_attribute: str,
    method: str = 'smote'
) -> Tuple[pd.DataFrame, int]:
    """
    Apply bias mitigation strategy
    
    Args:
        df: Input DataFrame
        target_column: Target column
        sensitive_attribute: Sensitive attribute
        method: Mitigation method ('smote' or 'reweight')
        
    Returns:
        Tuple of (mitigated DataFrame, number of changes)
    """
    if method == 'smote':
        return apply_smote_resampling(df, target_column, sensitive_attribute)
    elif method == 'reweight':
        return apply_reweighting(df, target_column, sensitive_attribute)
    else:
        raise ValueError(f"Unknown mitigation method: {method}")


def apply_smote_resampling(
    df: pd.DataFrame,
    target_column: str,
    sensitive_attribute: str
) -> Tuple[pd.DataFrame, int]:
    """
    Apply SMOTE resampling for bias mitigation
    
    Args:
        df: Input DataFrame
        target_column: Target column
        sensitive_attribute: Sensitive attribute
        
    Returns:
        Tuple of (mitigated DataFrame, number of synthetic samples added)
    """
    original_size = len(df)
    
    # Calculate group statistics
    group_stats = df.groupby(sensitive_attribute)[target_column].agg(['sum', 'count'])
    group_stats['rate'] = group_stats['sum'] / group_stats['count']
    
    # Calculate overall rate
    overall_rate = df[target_column].mean()
    
    # Identify underrepresented groups
    mitigated_df = df.copy()
    changes = 0
    
    for group_name in group_stats.index:
        group_rate = group_stats.loc[group_name, 'rate']
        
        # If group is underrepresented, add synthetic samples
        if group_rate < overall_rate * 0.9:
            group_data = df[df[sensitive_attribute] == group_name]
            positive_samples = group_data[group_data[target_column] == 1]
            
            if len(positive_samples) > 0:
                # Calculate number of samples needed
                n_needed = int((overall_rate - group_rate) * len(group_data))
                n_needed = min(n_needed, len(positive_samples))
                
                # Resample with replacement
                synthetic_samples = resample(
                    positive_samples,
                    n_samples=n_needed,
                    replace=True,
                    random_state=42
                )
                
                # Add noise to numeric columns
                for col in synthetic_samples.select_dtypes(include=[np.number]).columns:
                    if col != target_column:
                        noise = np.random.normal(0, synthetic_samples[col].std() * 0.1, len(synthetic_samples))
                        synthetic_samples.loc[:, col] = synthetic_samples[col] + noise
                
                mitigated_df = pd.concat([mitigated_df, synthetic_samples], ignore_index=True)
                changes += n_needed
    
    return mitigated_df, changes


def apply_reweighting(
    df: pd.DataFrame,
    target_column: str,
    sensitive_attribute: str
) -> Tuple[pd.DataFrame, int]:
    """
    Apply reweighting for bias mitigation
    
    Args:
        df: Input DataFrame
        target_column: Target column
        sensitive_attribute: Sensitive attribute
        
    Returns:
        Tuple of (DataFrame with weights column, number of reweighted samples)
    """
    mitigated_df = df.copy()
    
    # Calculate group statistics
    group_stats = {}
    overall_positive_rate = mitigated_df[target_column].mean()
    
    for group_name in mitigated_df[sensitive_attribute].unique():
        group_mask = mitigated_df[sensitive_attribute] == group_name
        group_size = group_mask.sum()
        group_positive_rate = mitigated_df[group_mask][target_column].mean()
        
        group_stats[group_name] = {
            'size': group_size,
            'positive_rate': group_positive_rate
        }
    
    # Calculate weights
    weights = []
    changes = 0
    
    for idx, row in mitigated_df.iterrows():
        group = row[sensitive_attribute]
        outcome = row[target_column]
        
        group_info = group_stats[group]
        
        # Calculate weight to balance positive rate
        if outcome == 1:
            weight = overall_positive_rate / group_info['positive_rate'] if group_info['positive_rate'] > 0 else 1.0
        else:
            weight = (1 - overall_positive_rate) / (1 - group_info['positive_rate']) if group_info['positive_rate'] < 1 else 1.0
        
        weights.append(weight)
        
        if abs(weight - 1.0) > 0.1:
            changes += 1
    
    mitigated_df['sample_weight'] = weights
    
    return mitigated_df, changes


def apply_threshold_optimization(
    df: pd.DataFrame,
    score_column: str,
    target_column: str,
    sensitive_attribute: str
) -> Tuple[pd.DataFrame, int]:
    """
    Apply group-specific threshold optimization
    
    Args:
        df: Input DataFrame
        score_column: Column containing prediction scores
        target_column: Target column
        sensitive_attribute: Sensitive attribute
        
    Returns:
        Tuple of (DataFrame with optimized predictions, number of changes)
    """
    mitigated_df = df.copy()
    changes = 0
    
    # Calculate group-specific thresholds
    thresholds = {}
    
    for group_name in df[sensitive_attribute].unique():
        group_data = df[df[sensitive_attribute] == group_name]
        
        # Calculate median score for threshold
        threshold = group_data[score_column].median()
        thresholds[group_name] = threshold
    
    # Apply thresholds
    new_predictions = []
    
    for idx, row in mitigated_df.iterrows():
        group = row[sensitive_attribute]
        score = row[score_column]
        threshold = thresholds[group]
        
        new_pred = 1 if score >= threshold else 0
        new_predictions.append(new_pred)
        
        if new_pred != row[target_column]:
            changes += 1
    
    mitigated_df[target_column + '_optimized'] = new_predictions
    
    return mitigated_df, changes


def compare_metrics(before_results: Dict, after_results: Dict) -> Dict:
    """
    Compare fairness metrics before and after mitigation
    
    Args:
        before_results: Results before mitigation
        after_results: Results after mitigation
        
    Returns:
        Dict: Comparison metrics
    """
    return {
        'before': {
            'bias_score': before_results['bias_score'],
            'disparate_impact': before_results['disparate_impact'],
            'parity_diff': before_results['demographic_parity_diff']
        },
        'after': {
            'bias_score': after_results['bias_score'],
            'disparate_impact': after_results['disparate_impact'],
            'parity_diff': after_results['demographic_parity_diff']
        },
        'change': {
            'bias_score': after_results['bias_score'] - before_results['bias_score'],
            'disparate_impact': after_results['disparate_impact'] - before_results['disparate_impact'],
            'parity_diff': after_results['demographic_parity_diff'] - before_results['demographic_parity_diff']
        },
        'improvement': {
            'bias_score': before_results['bias_score'] > after_results['bias_score'],
            'disparate_impact': after_results['disparate_impact'] > before_results['disparate_impact'],
            'parity_diff': after_results['demographic_parity_diff'] < before_results['demographic_parity_diff']
        }
    }


def calculate_fairness_cost(
    original_accuracy: float,
    mitigated_accuracy: float,
    fairness_improvement: float
) -> Dict:
    """
    Calculate the cost-benefit of fairness intervention
    
    Args:
        original_accuracy: Accuracy before mitigation
        mitigated_accuracy: Accuracy after mitigation
        fairness_improvement: Improvement in fairness metric
        
    Returns:
        Dict: Cost-benefit analysis
    """
    accuracy_cost = original_accuracy - mitigated_accuracy
    
    return {
        'accuracy_cost': accuracy_cost,
        'fairness_gain': fairness_improvement,
        'tradeoff_ratio': fairness_improvement / accuracy_cost if accuracy_cost > 0 else float('inf'),
        'worth_it': fairness_improvement > accuracy_cost * 2  # Simple heuristic
    }
