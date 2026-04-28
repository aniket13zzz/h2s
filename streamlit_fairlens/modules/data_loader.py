"""
Data Loading and Preprocessing Module
"""

import pandas as pd
import streamlit as st
from typing import Union
import io


def load_data(file: Union[str, io.BytesIO]) -> pd.DataFrame:
    """
    Load CSV data from file path or uploaded file
    
    Args:
        file: File path (str) or uploaded file object
        
    Returns:
        pd.DataFrame: Loaded data
    """
    try:
        if isinstance(file, str):
            df = pd.read_csv(file)
        else:
            df = pd.read_csv(file)
        
        # Basic validation
        if df.empty:
            st.error("❌ Uploaded file is empty!")
            return None
        
        # Remove rows with all NaN values
        df = df.dropna(how='all')
        
        # Convert column names to lowercase and replace spaces
        df.columns = df.columns.str.lower().str.replace(' ', '_')
        
        return df
        
    except Exception as e:
        st.error(f"❌ Error loading file: {str(e)}")
        return None


@st.cache_data
def preview_data(df: pd.DataFrame, n_rows: int = 10):
    """
    Display data preview with statistics
    
    Args:
        df: DataFrame to preview
        n_rows: Number of rows to show
    """
    col1, col2, col3 = st.columns(3)
    
    with col1:
        st.metric("Total Rows", f"{len(df):,}")
    
    with col2:
        st.metric("Total Columns", len(df.columns))
    
    with col3:
        st.metric("Memory Usage", f"{df.memory_usage(deep=True).sum() / 1024**2:.2f} MB")
    
    st.markdown("### First 10 Rows")
    st.dataframe(df.head(n_rows), use_container_width=True)
    
    st.markdown("### Column Types")
    col_types = pd.DataFrame({
        'Column': df.columns,
        'Type': df.dtypes.values,
        'Non-Null Count': df.count().values,
        'Null Count': df.isnull().sum().values
    })
    st.dataframe(col_types, use_container_width=True, hide_index=True)


def validate_binary_column(df: pd.DataFrame, column: str) -> bool:
    """
    Validate if a column is binary (suitable for fairness analysis)
    
    Args:
        df: DataFrame
        column: Column name to validate
        
    Returns:
        bool: True if binary, False otherwise
    """
    unique_values = df[column].dropna().unique()
    
    # Check if binary
    if len(unique_values) != 2:
        return False
    
    # Check if values are 0/1, True/False, or similar
    valid_binary_sets = [
        {0, 1},
        {0.0, 1.0},
        {'0', '1'},
        {True, False},
        {'true', 'false'},
        {'True', 'False'},
        {'yes', 'no'},
        {'Yes', 'No'}
    ]
    
    value_set = set(unique_values)
    
    return any(value_set == valid_set or 
               set(str(v).lower() for v in value_set) == set(str(v).lower() for v in valid_set)
               for valid_set in valid_binary_sets)


def preprocess_binary_column(df: pd.DataFrame, column: str) -> pd.DataFrame:
    """
    Convert binary column to 0/1 format
    
    Args:
        df: DataFrame
        column: Column name to convert
        
    Returns:
        pd.DataFrame: DataFrame with converted column
    """
    df = df.copy()
    
    unique_values = df[column].dropna().unique()
    
    # Map to 0/1
    if len(unique_values) == 2:
        # Assume first value is 0, second is 1
        value_map = {unique_values[0]: 0, unique_values[1]: 1}
        df[column] = df[column].map(value_map)
    
    return df
