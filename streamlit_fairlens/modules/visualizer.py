"""
Visualization Module using Plotly
"""

import plotly.graph_objects as go
import plotly.express as px
import pandas as pd
import streamlit as st
from typing import Dict


def create_selection_rate_chart(results: Dict) -> go.Figure:
    """
    Create selection rate bar chart
    
    Args:
        results: Fairness metrics results
        
    Returns:
        Plotly figure
    """
    group_metrics = results['group_metrics']
    
    fig = go.Figure()
    
    fig.add_trace(go.Bar(
        x=[g['group'] for g in group_metrics],
        y=[g['selection_rate'] * 100 for g in group_metrics],
        marker=dict(
            color=[g['selection_rate'] * 100 for g in group_metrics],
            colorscale='RdYlGn',
            showscale=False,
            line=dict(color='white', width=2)
        ),
        text=[f"{g['selection_rate']*100:.1f}%" for g in group_metrics],
        textposition='auto',
        hovertemplate='<b>%{x}</b><br>Selection Rate: %{y:.1f}%<extra></extra>'
    ))
    
    fig.update_layout(
        title="Selection Rate by Group",
        xaxis_title="Group",
        yaxis_title="Selection Rate (%)",
        template='plotly_white',
        height=400,
        showlegend=False,
        yaxis=dict(range=[0, 100])
    )
    
    return fig


def create_bias_gauge(bias_score: float) -> go.Figure:
    """
    Create bias score gauge chart
    
    Args:
        bias_score: Bias score (0-100)
        
    Returns:
        Plotly figure
    """
    # Determine color based on score
    if bias_score < 20:
        color = 'green'
        label = 'Fair'
    elif bias_score < 50:
        color = 'orange'
        label = 'Moderate'
    else:
        color = 'red'
        label = 'Biased'
    
    fig = go.Figure(go.Indicator(
        mode="gauge+number+delta",
        value=bias_score,
        domain={'x': [0, 1], 'y': [0, 1]},
        title={'text': f"Bias Score: {label}"},
        delta={'reference': 50},
        gauge={
            'axis': {'range': [None, 100]},
            'bar': {'color': color},
            'steps': [
                {'range': [0, 20], 'color': 'lightgreen'},
                {'range': [20, 50], 'color': 'lightyellow'},
                {'range': [50, 100], 'color': 'lightcoral'}
            ],
            'threshold': {
                'line': {'color': "red", 'width': 4},
                'thickness': 0.75,
                'value': 50
            }
        }
    ))
    
    fig.update_layout(
        height=350,
        margin=dict(l=20, r=20, t=80, b=20)
    )
    
    return fig


def create_correlation_heatmap(df: pd.DataFrame) -> go.Figure:
    """
    Create correlation heatmap
    
    Args:
        df: Input DataFrame
        
    Returns:
        Plotly figure
    """
    # Select numeric columns only
    numeric_df = df.select_dtypes(include=['number'])
    
    if numeric_df.empty:
        # Return empty figure with message
        fig = go.Figure()
        fig.add_annotation(
            text="No numeric columns available for correlation analysis",
            xref="paper", yref="paper",
            x=0.5, y=0.5, showarrow=False,
            font=dict(size=14)
        )
        return fig
    
    # Calculate correlation matrix
    corr_matrix = numeric_df.corr()
    
    fig = go.Figure(data=go.Heatmap(
        z=corr_matrix.values,
        x=corr_matrix.columns,
        y=corr_matrix.columns,
        colorscale='RdBu',
        zmid=0,
        text=corr_matrix.values,
        texttemplate='%{text:.2f}',
        textfont={"size": 10},
        colorbar=dict(title="Correlation")
    ))
    
    fig.update_layout(
        title="Feature Correlation Matrix",
        template='plotly_white',
        height=500,
        xaxis={'side': 'bottom'}
    )
    
    return fig


def create_metric_cards(results: Dict):
    """
    Create metric cards for dashboard
    
    Args:
        results: Fairness metrics results
    """
    col1, col2, col3, col4 = st.columns(4)
    
    # Bias Score
    with col1:
        bias_color = 'normal'
        if results['bias_score'] >= 50:
            bias_color = 'inverse'
        
        st.metric(
            "Bias Score",
            f"{results['bias_score']:.0f}/100",
            results['bias_level'],
            delta_color=bias_color
        )
    
    # Disparate Impact
    with col2:
        di_delta = f"{(results['disparate_impact'] - 0.8) * 100:.1f}%"
        di_color = 'normal' if results['disparate_impact'] >= 0.8 else 'inverse'
        
        st.metric(
            "Disparate Impact",
            f"{results['disparate_impact']:.1%}",
            di_delta + " from 80%",
            delta_color=di_color
        )
    
    # Demographic Parity
    with col3:
        dp_color = 'inverse' if results['demographic_parity_diff'] > 0.1 else 'normal'
        
        st.metric(
            "Parity Gap",
            f"{results['demographic_parity_diff']:.1%}",
            "Target: <10%",
            delta_color=dp_color
        )
    
    # Overall Selection Rate
    with col4:
        st.metric(
            "Overall Rate",
            f"{results['overall_selection_rate']:.1%}",
            f"{sum(g['selected'] for g in results['group_metrics'])}/{sum(g['total'] for g in results['group_metrics'])} selected"
        )


def create_group_comparison_chart(before_results: Dict, after_results: Dict) -> go.Figure:
    """
    Create before/after comparison chart
    
    Args:
        before_results: Results before mitigation
        after_results: Results after mitigation
        
    Returns:
        Plotly figure
    """
    groups = [g['group'] for g in before_results['group_metrics']]
    before_rates = [g['selection_rate'] * 100 for g in before_results['group_metrics']]
    after_rates = [g['selection_rate'] * 100 for g in after_results['group_metrics']]
    
    fig = go.Figure()
    
    fig.add_trace(go.Bar(
        name='Before Mitigation',
        x=groups,
        y=before_rates,
        marker_color='lightcoral',
        text=[f"{rate:.1f}%" for rate in before_rates],
        textposition='auto'
    ))
    
    fig.add_trace(go.Bar(
        name='After Mitigation',
        x=groups,
        y=after_rates,
        marker_color='lightgreen',
        text=[f"{rate:.1f}%" for rate in after_rates],
        textposition='auto'
    ))
    
    fig.update_layout(
        title="Selection Rates: Before vs After Mitigation",
        xaxis_title="Group",
        yaxis_title="Selection Rate (%)",
        barmode='group',
        template='plotly_white',
        height=400
    )
    
    return fig


def create_fairness_radar_chart(results: Dict) -> go.Figure:
    """
    Create radar chart showing multiple fairness metrics
    
    Args:
        results: Fairness metrics results
        
    Returns:
        Plotly figure
    """
    # Normalize metrics to 0-100 scale (higher = better)
    metrics = {
        'Disparate Impact': min(results['disparate_impact'] * 100, 100),
        'Demographic Parity': max(0, 100 - results['demographic_parity_diff'] * 1000),
        'Overall Fairness': 100 - results['bias_score']
    }
    
    categories = list(metrics.keys())
    values = list(metrics.values())
    
    fig = go.Figure()
    
    fig.add_trace(go.Scatterpolar(
        r=values,
        theta=categories,
        fill='toself',
        name='Fairness Metrics',
        marker=dict(color='rgb(99, 110, 250)')
    ))
    
    fig.update_layout(
        polar=dict(
            radialaxis=dict(
                visible=True,
                range=[0, 100]
            )
        ),
        showlegend=False,
        title="Fairness Metrics Radar",
        height=400
    )
    
    return fig
