"""
Bias Detection Module
"""

import pandas as pd
import numpy as np
from typing import Dict, List, Tuple


def detect_bias(
    df: pd.DataFrame,
    target_column: str,
    sensitive_attribute: str,
    threshold: float = 0.8
) -> Dict:
    """
    Detect bias in dataset
    
    Args:
        df: Input DataFrame
        target_column: Target column name
        sensitive_attribute: Sensitive attribute name
        threshold: Disparate impact threshold (default: 0.8 for EEOC)
        
    Returns:
        Dict: Bias detection results
    """
    # Calculate selection rates per group
    group_stats = {}
    
    for group_value in df[sensitive_attribute].unique():
        group_data = df[df[sensitive_attribute] == group_value]
        total = len(group_data)
        
        # Convert to numeric and sum
        selected = pd.to_numeric(group_data[target_column], errors='coerce').sum()
        
        selection_rate = selected / total if total > 0 else 0
        
        group_stats[group_value] = {
            'total': total,
            'selected': selected,
            'selection_rate': selection_rate
        }
    
    # Calculate disparate impact
    selection_rates = [stats['selection_rate'] for stats in group_stats.values()]
    min_rate = min(selection_rates)
    max_rate = max(selection_rates)
    
    disparate_impact = min_rate / max_rate if max_rate > 0 else 1.0
    
    # Determine if bias exists
    bias_detected = disparate_impact < threshold
    
    # Find privileged and unprivileged groups
    privileged_group = max(group_stats.items(), key=lambda x: x[1]['selection_rate'])
    unprivileged_group = min(group_stats.items(), key=lambda x: x[1]['selection_rate'])
    
    return {
        'bias_detected': bias_detected,
        'disparate_impact': disparate_impact,
        'threshold': threshold,
        'group_statistics': group_stats,
        'privileged_group': privileged_group[0],
        'unprivileged_group': unprivileged_group[0],
        'privileged_rate': privileged_group[1]['selection_rate'],
        'unprivileged_rate': unprivileged_group[1]['selection_rate']
    }


def identify_proxy_features(
    df: pd.DataFrame,
    sensitive_attribute: str,
    correlation_threshold: float = 0.5
) -> List[Tuple[str, float]]:
    """
    Identify potential proxy features for sensitive attribute
    
    Args:
        df: Input DataFrame
        sensitive_attribute: Sensitive attribute
        correlation_threshold: Correlation threshold for proxy detection
        
    Returns:
        List of (feature, correlation) tuples
    """
    # Encode sensitive attribute if categorical
    if df[sensitive_attribute].dtype == 'object':
        sensitive_encoded = pd.Categorical(df[sensitive_attribute]).codes
    else:
        sensitive_encoded = df[sensitive_attribute]
    
    # Calculate correlations with numeric columns
    proxy_features = []
    
    for col in df.select_dtypes(include=[np.number]).columns:
        if col != sensitive_attribute:
            correlation = abs(df[col].corr(pd.Series(sensitive_encoded)))
            
            if correlation >= correlation_threshold:
                proxy_features.append((col, correlation))
    
    # Sort by correlation strength
    proxy_features.sort(key=lambda x: x[1], reverse=True)
    
    return proxy_features


def calculate_feature_importance_for_fairness(
    df: pd.DataFrame,
    target_column: str,
    sensitive_attribute: str
) -> pd.DataFrame:
    """
    Calculate feature importance considering fairness
    
    Args:
        df: Input DataFrame
        target_column: Target column
        sensitive_attribute: Sensitive attribute
        
    Returns:
        DataFrame with feature importance scores
    """
    from sklearn.ensemble import RandomForestClassifier
    from sklearn.preprocessing import LabelEncoder
    
    # Prepare data
    X = df.drop(columns=[target_column, sensitive_attribute])
    y = df[target_column]
    
    # Encode categorical variables
    le = LabelEncoder()
    for col in X.select_dtypes(include=['object']).columns:
        X[col] = le.fit_transform(X[col].astype(str))
    
    # Train random forest
    rf = RandomForestClassifier(n_estimators=100, random_state=42)
    rf.fit(X, y)
    
    # Get feature importances
    importance_df = pd.DataFrame({
        'feature': X.columns,
        'importance': rf.feature_importances_
    }).sort_values('importance', ascending=False)
    
    return importance_df


def analyze_intersectional_bias(
    df: pd.DataFrame,
    target_column: str,
    sensitive_attributes: List[str]
) -> Dict:
    """
    Analyze intersectional bias across multiple sensitive attributes
    
    Args:
        df: Input DataFrame
        target_column: Target column
        sensitive_attributes: List of sensitive attributes
        
    Returns:
        Dict: Intersectional bias analysis results
    """
    # Create intersectional groups
    df['intersectional_group'] = df[sensitive_attributes].astype(str).agg('-'.join, axis=1)
    
    # Calculate selection rates for each intersectional group
    group_stats = {}
    
    for group in df['intersectional_group'].unique():
        group_data = df[df['intersectional_group'] == group]
        total = len(group_data)
        selected = pd.to_numeric(group_data[target_column], errors='coerce').sum()
        
        group_stats[group] = {
            'total': total,
            'selected': selected,
            'selection_rate': selected / total if total > 0 else 0
        }
    
    # Calculate disparate impact for intersectional groups
    rates = [stats['selection_rate'] for stats in group_stats.values()]
    disparate_impact = min(rates) / max(rates) if max(rates) > 0 else 1.0
    
    return {
        'intersectional_groups': group_stats,
        'disparate_impact': disparate_impact,
        'most_advantaged': max(group_stats.items(), key=lambda x: x[1]['selection_rate'])[0],
        'most_disadvantaged': min(group_stats.items(), key=lambda x: x[1]['selection_rate'])[0]
    }
