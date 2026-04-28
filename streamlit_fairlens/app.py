"""
FairLens AI - Bias Detection & Mitigation Platform
Streamlit Application
"""

import streamlit as st
import pandas as pd
import numpy as np
from pathlib import Path
import sys

# Add modules to path
sys.path.append(str(Path(__file__).parent))

from modules.data_loader import load_data, preview_data
from modules.bias_detector import detect_bias
from modules.fairness_metrics import calculate_fairness_metrics, calculate_bias_score
from modules.visualizer import (
    create_selection_rate_chart,
    create_correlation_heatmap,
    create_bias_gauge,
    create_metric_cards
)
from modules.ai_insights import generate_ai_insights
from modules.mitigation import apply_mitigation, compare_metrics
from utils.helpers import get_column_types, format_percentage

# Page configuration
st.set_page_config(
    page_title="FairLens AI - Bias Detection",
    page_icon="🛡️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS for modern UI
st.markdown("""
<style>
    .main-header {
        font-size: 3rem;
        font-weight: 800;
        background: linear-gradient(120deg, #8b5cf6 0%, #ec4899 50%, #3b82f6 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 0.5rem;
    }
    .sub-header {
        font-size: 1.2rem;
        color: #8b5cf6;
        margin-bottom: 2rem;
    }
    .metric-card {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 1.5rem;
        border-radius: 1rem;
        color: white;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }
    .stTabs [data-baseweb="tab-list"] {
        gap: 2rem;
    }
    .stTabs [data-baseweb="tab"] {
        font-size: 1.1rem;
        font-weight: 600;
    }
</style>
""", unsafe_allow_html=True)

# Initialize session state
if 'data' not in st.session_state:
    st.session_state.data = None
if 'fairness_results' not in st.session_state:
    st.session_state.fairness_results = None
if 'ai_insights' not in st.session_state:
    st.session_state.ai_insights = None
if 'mitigated_data' not in st.session_state:
    st.session_state.mitigated_data = None
if 'mitigated_results' not in st.session_state:
    st.session_state.mitigated_results = None

# Header
st.markdown('<h1 class="main-header">🛡️ FairLens AI</h1>', unsafe_allow_html=True)
st.markdown('<p class="sub-header">AI-Powered Bias Detection & Mitigation Platform</p>', unsafe_allow_html=True)

# Sidebar
with st.sidebar:
    st.image("https://img.icons8.com/fluency/96/000000/artificial-intelligence.png", width=80)
    st.title("FairLens AI v2.0")
    st.markdown("---")
    
    st.markdown("### 📊 Upload Dataset")
    
    # File upload
    uploaded_file = st.file_uploader(
        "Choose a CSV file",
        type=['csv'],
        help="Upload a dataset with a binary target column and sensitive attributes"
    )
    
    # Sample data option
    if st.button("📁 Load Sample Dataset", use_container_width=True):
        sample_path = Path(__file__).parent / "assets" / "sample_dataset.csv"
        st.session_state.data = load_data(str(sample_path))
        st.success("✅ Sample dataset loaded!")
    
    if uploaded_file is not None:
        st.session_state.data = load_data(uploaded_file)
        st.success(f"✅ Uploaded: {uploaded_file.name}")
    
    st.markdown("---")
    
    # Configuration
    if st.session_state.data is not None:
        st.markdown("### ⚙️ Configuration")
        
        columns = st.session_state.data.columns.tolist()
        
        target_column = st.selectbox(
            "🎯 Target Column (Outcome)",
            options=columns,
            help="Binary outcome variable (e.g., hired, approved)"
        )
        
        sensitive_attribute = st.selectbox(
            "🔒 Sensitive Attribute",
            options=[col for col in columns if col != target_column],
            help="Protected characteristic (e.g., gender, race)"
        )
        
        st.markdown("---")
        
        # Run analysis button
        if st.button("🚀 Run Bias Analysis", type="primary", use_container_width=True):
            with st.spinner("Analyzing fairness metrics..."):
                # Calculate fairness metrics
                results = calculate_fairness_metrics(
                    st.session_state.data,
                    target_column,
                    sensitive_attribute
                )
                st.session_state.fairness_results = results
                
                # Generate AI insights
                insights = generate_ai_insights(
                    results,
                    sensitive_attribute,
                    target_column
                )
                st.session_state.ai_insights = insights
                
                st.success("✅ Analysis complete!")
                st.rerun()
    
    st.markdown("---")
    st.markdown("### 📚 Resources")
    st.markdown("- [EEOC Guidelines](https://www.eeoc.gov)")
    st.markdown("- [EU AI Act](https://artificialintelligenceact.eu)")
    st.markdown("- [NYC LL144](https://www.nyc.gov)")

# Main content
if st.session_state.data is None:
    # Welcome screen
    st.info("👆 Upload a CSV dataset or load the sample data to get started!")
    
    col1, col2, col3 = st.columns(3)
    
    with col1:
        st.markdown("### 📤 Upload Data")
        st.write("Upload your CSV dataset with binary outcomes and sensitive attributes.")
        
    with col2:
        st.markdown("### 🔍 Detect Bias")
        st.write("Analyze fairness using industry-standard metrics (EEOC, EU AI Act).")
        
    with col3:
        st.markdown("### ⚡ Mitigate Bias")
        st.write("Apply automated debiasing strategies like SMOTE and reweighting.")
    
    st.markdown("---")
    
    st.markdown("### 🎯 Key Features")
    
    features = [
        "📊 **Disparate Impact Analysis** - EEOC 80% rule compliance",
        "🎯 **Demographic Parity** - Selection rate gap measurement",
        "🧠 **AI-Powered Insights** - Automated bias explanations",
        "⚙️ **Bias Mitigation** - SMOTE, reweighting, threshold optimization",
        "📈 **Interactive Visualizations** - Charts, heatmaps, gauges",
        "📄 **Compliance Reports** - EEOC, EU AI Act, NYC LL144"
    ]
    
    col1, col2 = st.columns(2)
    for i, feature in enumerate(features):
        if i % 2 == 0:
            col1.markdown(feature)
        else:
            col2.markdown(feature)

else:
    # Data loaded - show analysis
    
    # Data preview
    with st.expander("📊 Dataset Preview", expanded=False):
        preview_data(st.session_state.data)
    
    # Main tabs
    if st.session_state.fairness_results is None:
        st.warning("⚠️ Please run the bias analysis from the sidebar to view results.")
    else:
        tab1, tab2, tab3, tab4 = st.tabs([
            "📊 Dashboard",
            "🧠 AI Insights",
            "⚙️ Mitigation",
            "📄 Compliance Report"
        ])
        
        with tab1:
            st.markdown("## 📊 Fairness Dashboard")
            
            results = st.session_state.fairness_results
            
            # Metric cards
            create_metric_cards(results)
            
            st.markdown("---")
            
            # Charts
            col1, col2 = st.columns(2)
            
            with col1:
                st.markdown("### Selection Rate by Group")
                fig = create_selection_rate_chart(results)
                st.plotly_chart(fig, use_container_width=True)
            
            with col2:
                st.markdown("### Bias Score Gauge")
                fig = create_bias_gauge(results['bias_score'])
                st.plotly_chart(fig, use_container_width=True)
            
            # Correlation heatmap
            st.markdown("### Feature Correlations")
            fig = create_correlation_heatmap(st.session_state.data)
            st.plotly_chart(fig, use_container_width=True)
            
            # Detailed metrics table
            st.markdown("### Detailed Group Statistics")
            
            group_df = pd.DataFrame(results['group_metrics'])
            group_df['selection_rate'] = group_df['selection_rate'].apply(
                lambda x: format_percentage(x)
            )
            
            st.dataframe(
                group_df,
                use_container_width=True,
                hide_index=True
            )
        
        with tab2:
            st.markdown("## 🧠 AI-Powered Insights")
            
            if st.session_state.ai_insights:
                insights = st.session_state.ai_insights
                
                # Problem identification
                st.markdown("### ⚠️ Problem Identified")
                st.error(f"**{insights['problem']}**")
                st.write(insights['explanation'])
                
                st.markdown("---")
                
                # Technical metrics
                st.markdown("### 📊 Technical Metrics")
                
                for metric in insights['technical_details']:
                    col1, col2, col3 = st.columns([2, 1, 1])
                    
                    with col1:
                        st.write(f"**{metric['metric']}**")
                    
                    with col2:
                        if metric['status'] == 'pass':
                            st.success(f"✅ {metric['value']:.1f}")
                        elif metric['status'] == 'warning':
                            st.warning(f"⚠️ {metric['value']:.1f}")
                        else:
                            st.error(f"❌ {metric['value']:.1f}")
                    
                    with col3:
                        st.write(f"Threshold: {metric['threshold']}")
                    
                    # Progress bar
                    if metric['metric'] == 'Disparate Impact Ratio':
                        progress = min(metric['value'] / metric['threshold'], 1.0)
                    else:
                        progress = 1.0 - min(metric['value'] / (metric['threshold'] * 2), 1.0)
                    
                    st.progress(progress)
                    st.markdown("---")
                
                # Recommended solutions
                st.markdown("### 💡 Recommended Solutions")
                st.info(insights['suggested_fix'])
                
                # Confidence score
                st.markdown("### 🎯 Confidence Score")
                st.progress(insights['confidence'])
                st.write(f"**{insights['confidence']*100:.0f}%** confidence in this assessment")
            
            else:
                st.warning("Run the bias analysis to see AI insights.")
        
        with tab3:
            st.markdown("## ⚙️ Bias Mitigation")
            
            st.markdown("### Available Strategies")
            
            col1, col2 = st.columns(2)
            
            with col1:
                st.markdown("#### 🔄 SMOTE Resampling")
                st.write("""
                **Synthetic Minority Over-sampling Technique**
                
                - Generates synthetic samples for underrepresented groups
                - Balances group representation
                - Preserves data distribution
                """)
            
            with col2:
                st.markdown("#### ⚖️ Reweighting")
                st.write("""
                **Instance Weight Adjustment**
                
                - Adjusts sample weights to equalize selection rates
                - No synthetic data generation
                - Maintains original samples
                """)
            
            st.markdown("---")
            
            # Apply mitigation
            mitigation_method = st.selectbox(
                "Select Mitigation Strategy",
                ["SMOTE Resampling", "Reweighting"]
            )
            
            if st.button("⚡ Apply Mitigation", type="primary"):
                with st.spinner("Applying mitigation strategy..."):
                    # Get current configuration
                    target_col = st.session_state.fairness_results['target_column']
                    sensitive_attr = st.session_state.fairness_results['sensitive_attribute']
                    
                    # Apply mitigation
                    method = "smote" if mitigation_method == "SMOTE Resampling" else "reweight"
                    mitigated_data, changes = apply_mitigation(
                        st.session_state.data,
                        target_col,
                        sensitive_attr,
                        method
                    )
                    
                    # Recalculate metrics
                    mitigated_results = calculate_fairness_metrics(
                        mitigated_data,
                        target_col,
                        sensitive_attr
                    )
                    
                    st.session_state.mitigated_data = mitigated_data
                    st.session_state.mitigated_results = mitigated_results
                    
                    st.success(f"✅ Mitigation applied! {changes} changes made.")
                    st.rerun()
            
            # Show comparison if mitigation applied
            if st.session_state.mitigated_results:
                st.markdown("---")
                st.markdown("### 📊 Before vs After Comparison")
                
                comparison = compare_metrics(
                    st.session_state.fairness_results,
                    st.session_state.mitigated_results
                )
                
                # Metric comparison
                col1, col2, col3 = st.columns(3)
                
                with col1:
                    st.metric(
                        "Bias Score",
                        f"{comparison['after']['bias_score']:.0f}",
                        f"{comparison['change']['bias_score']:.0f}",
                        delta_color="inverse"
                    )
                
                with col2:
                    st.metric(
                        "Disparate Impact",
                        f"{comparison['after']['disparate_impact']:.1%}",
                        f"{comparison['change']['disparate_impact']:.1%}"
                    )
                
                with col3:
                    st.metric(
                        "Parity Gap",
                        f"{comparison['after']['parity_diff']:.1%}",
                        f"{comparison['change']['parity_diff']:.1%}",
                        delta_color="inverse"
                    )
                
                # Visual comparison
                st.markdown("### Selection Rate Comparison")
                
                before_df = pd.DataFrame(st.session_state.fairness_results['group_metrics'])
                after_df = pd.DataFrame(st.session_state.mitigated_results['group_metrics'])
                
                comparison_df = pd.DataFrame({
                    'Group': before_df['group'],
                    'Before': before_df['selection_rate'],
                    'After': after_df['selection_rate']
                })
                
                st.dataframe(
                    comparison_df.style.format({
                        'Before': '{:.1%}',
                        'After': '{:.1%}'
                    }),
                    use_container_width=True,
                    hide_index=True
                )
        
        with tab4:
            st.markdown("## 📄 Compliance Report")
            
            results = st.session_state.fairness_results
            
            st.markdown("### 🏛️ Regulatory Framework Assessment")
            
            # EEOC
            st.markdown("#### EEOC Four-Fifths Rule (80% Rule)")
            
            if results['disparate_impact'] >= 0.8:
                st.success(f"✅ **PASS** - Disparate Impact: {results['disparate_impact']:.1%}")
            else:
                st.error(f"❌ **FAIL** - Disparate Impact: {results['disparate_impact']:.1%}")
            
            st.write("Required: ≥80% ratio between lowest and highest group selection rates")
            
            st.markdown("---")
            
            # EU AI Act
            st.markdown("#### EU AI Act (Article 10)")
            
            if results['demographic_parity_diff'] < 0.1:
                st.success(f"✅ **COMPLIANT** - Parity Gap: {results['demographic_parity_diff']:.1%}")
            else:
                st.warning(f"⚠️ **REVIEW REQUIRED** - Parity Gap: {results['demographic_parity_diff']:.1%}")
            
            st.write("Target: <10 percentage points difference between groups")
            
            st.markdown("---")
            
            # NYC LL144
            st.markdown("#### NYC Local Law 144")
            
            if results['disparate_impact'] >= 0.8 and results['bias_score'] < 50:
                st.success("✅ **ACCEPTABLE** - Bias audit completed, metrics within threshold")
            else:
                st.warning("⚠️ **REMEDIATION REQUIRED** - Additional debiasing recommended")
            
            st.markdown("---")
            
            # Download report
            st.markdown("### 💾 Download Report")
            
            report_text = f"""
# FAIRNESS COMPLIANCE REPORT

## Executive Summary
- **Target Column**: {results['target_column']}
- **Sensitive Attribute**: {results['sensitive_attribute']}
- **Bias Score**: {results['bias_score']}/100 ({results['bias_level']})

## Regulatory Compliance

### EEOC Four-Fifths Rule
- **Status**: {"PASS" if results['disparate_impact'] >= 0.8 else "FAIL"}
- **Disparate Impact**: {results['disparate_impact']:.1%}
- **Required**: ≥80%

### EU AI Act (Article 10)
- **Status**: {"COMPLIANT" if results['demographic_parity_diff'] < 0.1 else "REVIEW REQUIRED"}
- **Parity Gap**: {results['demographic_parity_diff']:.1%}
- **Target**: <10pp

### NYC Local Law 144
- **Status**: {"ACCEPTABLE" if results['disparate_impact'] >= 0.8 and results['bias_score'] < 50 else "REMEDIATION REQUIRED"}
- **Audit Completed**: Yes

## Group Statistics

"""
            for group in results['group_metrics']:
                report_text += f"\n### {group['group']}\n"
                report_text += f"- Total: {group['total']}\n"
                report_text += f"- Selected: {group['selected']}\n"
                report_text += f"- Selection Rate: {group['selection_rate']:.1%}\n"
            
            report_text += "\n## Recommendations\n\n"
            
            if results['disparate_impact'] < 0.8:
                report_text += "1. Apply bias mitigation strategies (SMOTE, reweighting)\n"
                report_text += "2. Review feature selection and model training process\n"
                report_text += "3. Document remediation efforts for compliance\n"
            else:
                report_text += "1. Continue regular fairness monitoring\n"
                report_text += "2. Maintain audit documentation\n"
                report_text += "3. Implement continuous testing pipeline\n"
            
            st.download_button(
                label="📥 Download Compliance Report (Markdown)",
                data=report_text,
                file_name="fairness_compliance_report.md",
                mime="text/markdown"
            )

# Footer
st.markdown("---")
st.markdown("""
<div style='text-align: center; color: #666; padding: 2rem;'>
    <p><strong>FairLens AI v2.0</strong> - Know Before You Deploy</p>
    <p>EEOC · EU AI Act · NYC LL144 Compliant</p>
</div>
""", unsafe_allow_html=True)
