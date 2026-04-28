"""
Fairness Metrics Calculation Module
"""

import pandas as pd
import numpy as np
from typing import Dict, List


def calculate_fairness_metrics(
    df: pd.DataFrame,
    target_column: str,
    sensitive_attribute: str
) -> Dict:
    """
    Calculate comprehensive fairness metrics
    
    Args:
        df: Input DataFrame
        target_column: Binary target column
        sensitive_attribute: Protected attribute column
        
    Returns:
        Dict: Dictionary containing all fairness metrics
    """
    # Group by sensitive attribute
    grouped = df.groupby(sensitive_attribute)[target_column]
    
    # Calculate group statistics
    group_metrics = []
    
    for group_name, group_data in df.groupby(sensitive_attribute):
        total = len(group_data)
        
        # Convert target to numeric if needed
        group_target = pd.to_numeric(group_data[target_column], errors='coerce')
        selected = group_target.sum()
        
        selection_rate = selected / total if total > 0 else 0
        
        group_metrics.append({
            'group': str(group_name),
            'total': int(total),
            'selected': int(selected),
            'selection_rate': float(selection_rate)
        })
    
    # Calculate disparate impact
    selection_rates = [g['selection_rate'] for g in group_metrics]
    min_rate = min(selection_rates)
    max_rate = max(selection_rates)
    
    disparate_impact = min_rate / max_rate if max_rate > 0 else 1.0
    
    # Calculate demographic parity difference
    demographic_parity_diff = max_rate - min_rate
    
    # Calculate overall selection rate
    total_selected = sum(g['selected'] for g in group_metrics)
    total_count = sum(g['total'] for g in group_metrics)
    overall_selection_rate = total_selected / total_count if total_count > 0 else 0
    
    # Calculate bias score
    bias_score = calculate_bias_score(disparate_impact, demographic_parity_diff)
    
    # Determine bias level
    if bias_score < 20:
        bias_level = 'Fair'
    elif bias_score < 50:
        bias_level = 'Moderate'
    else:
        bias_level = 'Biased'
    
    return {
        'group_metrics': group_metrics,
        'disparate_impact': float(disparate_impact),
        'demographic_parity_diff': float(demographic_parity_diff),
        'bias_score': float(bias_score),
        'bias_level': bias_level,
        'overall_selection_rate': float(overall_selection_rate),
        'target_column': target_column,
        'sensitive_attribute': sensitive_attribute
    }


def calculate_bias_score(disparate_impact: float, demographic_parity_diff: float) -> float:
    """
    Calculate composite bias score (0-100)
    
    Lower score = more fair
    
    Args:
        disparate_impact: Disparate impact ratio
        demographic_parity_diff: Demographic parity difference
        
    Returns:
        float: Bias score (0-100)
    """
    # Factor 1: Disparate Impact (weight: 60%)
    # Perfect DI = 1.0, failing threshold = 0.8
    di_score = max(0, (0.8 - disparate_impact) / 0.8) * 60
    
    # Factor 2: Demographic Parity (weight: 40%)
    # Perfect DP = 0, failing threshold = 0.1
    dp_score = min(demographic_parity_diff * 400, 40)
    
    # Combined score
    bias_score = min(100, di_score + dp_score)
    
    return round(bias_score, 1)


def calculate_statistical_parity(df: pd.DataFrame, target_column: str, sensitive_attribute: str) -> float:
    """
    Calculate statistical parity difference
    
    Args:
        df: Input DataFrame
        target_column: Target column
        sensitive_attribute: Sensitive attribute
        
    Returns:
        float: Statistical parity difference
    """
    groups = df.groupby(sensitive_attribute)[target_column]
    
    rates = []
    for name, group in groups:
        rate = pd.to_numeric(group, errors='coerce').mean()
        rates.append(rate)
    
    return max(rates) - min(rates)


def calculate_equal_opportunity(
    df: pd.DataFrame,
    target_column: str,
    prediction_column: str,
    sensitive_attribute: str
) -> float:
    """
    Calculate equal opportunity difference (TPR gap)
    
    Args:
        df: Input DataFrame
        target_column: True labels
        prediction_column: Predicted labels
        sensitive_attribute: Sensitive attribute
        
    Returns:
        float: Equal opportunity difference
    """
    # Filter to positive class (target = 1)
    positive_class = df[df[target_column] == 1]
    
    tpr_by_group = []
    
    for name, group in positive_class.groupby(sensitive_attribute):
        predictions = pd.to_numeric(group[prediction_column], errors='coerce')
        tpr = predictions.mean()
        tpr_by_group.append(tpr)
    
    return max(tpr_by_group) - min(tpr_by_group) if tpr_by_group else 0


def calculate_predictive_parity(
    df: pd.DataFrame,
    target_column: str,
    prediction_column: str,
    sensitive_attribute: str
) -> float:
    """
    Calculate predictive parity difference (precision gap)
    
    Args:
        df: Input DataFrame
        target_column: True labels
        prediction_column: Predicted labels
        sensitive_attribute: Sensitive attribute
        
    Returns:
        float: Predictive parity difference
    """
    # Filter to predicted positive (prediction = 1)
    predicted_positive = df[df[prediction_column] == 1]
    
    precision_by_group = []
    
    for name, group in predicted_positive.groupby(sensitive_attribute):
        targets = pd.to_numeric(group[target_column], errors='coerce')
        precision = targets.mean()
        precision_by_group.append(precision)
    
    return max(precision_by_group) - min(precision_by_group) if precision_by_group else 0
