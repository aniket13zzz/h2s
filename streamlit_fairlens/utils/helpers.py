"""
Utility Helper Functions
"""

import pandas as pd
import numpy as np
from typing import Dict, List


def get_column_types(df: pd.DataFrame) -> Dict[str, List[str]]:
    """
    Categorize columns by type
    
    Args:
        df: Input DataFrame
        
    Returns:
        Dict: Column categories
    """
    numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    categorical_cols = df.select_dtypes(include=['object', 'category']).columns.tolist()
    datetime_cols = df.select_dtypes(include=['datetime64']).columns.tolist()
    
    return {
        'numeric': numeric_cols,
        'categorical': categorical_cols,
        'datetime': datetime_cols
    }


def format_percentage(value: float, decimals: int = 1) -> str:
    """
    Format float as percentage string
    
    Args:
        value: Float value (0-1)
        decimals: Number of decimal places
        
    Returns:
        str: Formatted percentage
    """
    return f"{value * 100:.{decimals}f}%"


def calculate_statistics(df: pd.DataFrame, column: str) -> Dict:
    """
    Calculate basic statistics for a column
    
    Args:
        df: Input DataFrame
        column: Column name
        
    Returns:
        Dict: Statistics
    """
    col_data = df[column]
    
    if pd.api.types.is_numeric_dtype(col_data):
        return {
            'mean': col_data.mean(),
            'median': col_data.median(),
            'std': col_data.std(),
            'min': col_data.min(),
            'max': col_data.max(),
            'q25': col_data.quantile(0.25),
            'q75': col_data.quantile(0.75)
        }
    else:
        value_counts = col_data.value_counts()
        return {
            'unique_values': col_data.nunique(),
            'most_common': value_counts.index[0] if len(value_counts) > 0 else None,
            'most_common_count': value_counts.iloc[0] if len(value_counts) > 0 else 0,
            'distribution': value_counts.to_dict()
        }


def detect_outliers(df: pd.DataFrame, column: str, method: str = 'iqr') -> pd.Series:
    """
    Detect outliers in a numeric column
    
    Args:
        df: Input DataFrame
        column: Column name
        method: Detection method ('iqr' or 'zscore')
        
    Returns:
        pd.Series: Boolean series indicating outliers
    """
    if method == 'iqr':
        Q1 = df[column].quantile(0.25)
        Q3 = df[column].quantile(0.75)
        IQR = Q3 - Q1
        
        lower_bound = Q1 - 1.5 * IQR
        upper_bound = Q3 + 1.5 * IQR
        
        return (df[column] < lower_bound) | (df[column] > upper_bound)
    
    elif method == 'zscore':
        z_scores = np.abs((df[column] - df[column].mean()) / df[column].std())
        return z_scores > 3
    
    else:
        raise ValueError(f"Unknown outlier detection method: {method}")


def encode_categorical(df: pd.DataFrame, column: str, method: str = 'label') -> pd.Series:
    """
    Encode categorical variable
    
    Args:
        df: Input DataFrame
        column: Column name
        method: Encoding method ('label' or 'onehot')
        
    Returns:
        pd.Series or pd.DataFrame: Encoded values
    """
    if method == 'label':
        return pd.Categorical(df[column]).codes
    elif method == 'onehot':
        return pd.get_dummies(df[column], prefix=column)
    else:
        raise ValueError(f"Unknown encoding method: {method}")


def safe_division(numerator: float, denominator: float, default: float = 0.0) -> float:
    """
    Perform safe division with default for division by zero
    
    Args:
        numerator: Numerator
        denominator: Denominator
        default: Default value if denominator is zero
        
    Returns:
        float: Division result or default
    """
    return numerator / denominator if denominator != 0 else default


def normalize_scores(scores: List[float], min_val: float = 0.0, max_val: float = 1.0) -> List[float]:
    """
    Normalize scores to specified range
    
    Args:
        scores: List of scores
        min_val: Minimum value of range
        max_val: Maximum value of range
        
    Returns:
        List: Normalized scores
    """
    scores_array = np.array(scores)
    score_min = scores_array.min()
    score_max = scores_array.max()
    
    if score_max == score_min:
        return [min_val] * len(scores)
    
    normalized = (scores_array - score_min) / (score_max - score_min)
    normalized = normalized * (max_val - min_val) + min_val
    
    return normalized.tolist()


def create_summary_report(fairness_results: Dict) -> str:
    """
    Create text summary report
    
    Args:
        fairness_results: Fairness metrics results
        
    Returns:
        str: Summary report
    """
    report = "=" * 60 + "\n"
    report += "FAIRNESS ANALYSIS SUMMARY\n"
    report += "=" * 60 + "\n\n"
    
    report += f"Bias Score: {fairness_results['bias_score']:.1f}/100 ({fairness_results['bias_level']})\n"
    report += f"Disparate Impact: {fairness_results['disparate_impact']:.1%}\n"
    report += f"Demographic Parity Gap: {fairness_results['demographic_parity_diff']:.1%}\n"
    report += f"Overall Selection Rate: {fairness_results['overall_selection_rate']:.1%}\n\n"
    
    report += "Group Statistics:\n"
    report += "-" * 60 + "\n"
    
    for group in fairness_results['group_metrics']:
        report += f"\n{group['group']}:\n"
        report += f"  Total: {group['total']}\n"
        report += f"  Selected: {group['selected']}\n"
        report += f"  Selection Rate: {group['selection_rate']:.1%}\n"
    
    report += "\n" + "=" * 60 + "\n"
    
    return report


def validate_dataframe(df: pd.DataFrame) -> tuple:
    """
    Validate DataFrame for fairness analysis
    
    Args:
        df: Input DataFrame
        
    Returns:
        tuple: (is_valid: bool, errors: List[str])
    """
    errors = []
    
    # Check if empty
    if df.empty:
        errors.append("DataFrame is empty")
        return False, errors
    
    # Check for minimum rows
    if len(df) < 10:
        errors.append("DataFrame has fewer than 10 rows")
    
    # Check for NaN values
    if df.isnull().any().any():
        null_cols = df.columns[df.isnull().any()].tolist()
        errors.append(f"Columns with null values: {', '.join(null_cols)}")
    
    # Check for at least 2 columns
    if len(df.columns) < 2:
        errors.append("DataFrame must have at least 2 columns")
    
    return len(errors) == 0, errors
