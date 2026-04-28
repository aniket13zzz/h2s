# 📁 FairLens AI - Complete File Structure

## Overview

This document describes every file in the FairLens AI Streamlit project.

---

## 📂 Root Directory

```
fairlens_ai/
├── app.py                      # Main Streamlit application
├── requirements.txt            # Python dependencies
├── README.md                   # Project documentation
├── INSTALLATION.md            # Installation guide
├── FILE_STRUCTURE.md          # This file
├── .env.example               # Environment variables template
│
├── modules/                   # Core functionality modules
│   ├── data_loader.py        # Data loading and preprocessing
│   ├── bias_detector.py      # Bias detection algorithms
│   ├── fairness_metrics.py   # Fairness metric calculations
│   ├── visualizer.py         # Plotly visualizations
│   ├── mitigation.py         # Bias mitigation strategies
│   └── ai_insights.py        # AI insights generation
│
├── assets/                    # Static assets
│   └── sample_dataset.csv    # Sample hiring dataset
│
└── utils/                     # Utility functions
    └── helpers.py            # Helper functions
```

---

## 📄 File Descriptions

### `app.py` (Main Application)

**Purpose**: Main Streamlit application entry point

**What it does**:
- Sets up page configuration and custom CSS
- Manages session state
- Creates sidebar with upload and configuration
- Displays main content with tabs (Dashboard, AI Insights, Mitigation, Compliance)
- Handles user interactions and workflow

**Key Features**:
- File upload interface
- Sample data loader
- Configuration sidebar
- 4 main tabs for analysis
- Metric cards and visualizations
- Report download

**Lines of Code**: ~450

---

### `requirements.txt`

**Purpose**: Python package dependencies

**Packages Included**:
- `streamlit>=1.28.0` - Web framework
- `pandas>=2.0.0` - Data manipulation
- `numpy>=1.24.0` - Numerical computing
- `scikit-learn>=1.3.0` - Machine learning
- `imbalanced-learn>=0.11.0` - SMOTE implementation
- `plotly>=5.17.0` - Interactive visualizations
- `matplotlib>=3.7.0` - Static plots
- `seaborn>=0.12.0` - Statistical visualization
- `python-dotenv>=1.0.0` - Environment variables

**Optional**:
- `google-generativeai` - Gemini API
- `openai` - OpenAI API

---

### `README.md`

**Purpose**: Complete project documentation

**Sections**:
1. Features overview
2. Quick start guide
3. Usage instructions
4. Fairness metrics explained
5. Mitigation strategies
6. Regulatory compliance
7. Configuration
8. Troubleshooting
9. Contributing guidelines
10. Resources and references

**Length**: ~500 lines

---

### `INSTALLATION.md`

**Purpose**: Detailed installation instructions

**Sections**:
1. Prerequisites
2. Installation methods (3 options)
3. Configuration
4. Verification steps
5. Troubleshooting
6. Package versions
7. Deployment instructions

**Length**: ~300 lines

---

### `.env.example`

**Purpose**: Environment variables template

**Variables**:
- `USE_LLM_API` - Enable/disable LLM
- `GEMINI_API_KEY` - Google Gemini API key
- `OPENAI_API_KEY` - OpenAI API key
- `MAX_UPLOAD_SIZE_MB` - File size limit
- `DISPARATE_IMPACT_THRESHOLD` - DI threshold
- `DEMOGRAPHIC_PARITY_THRESHOLD` - DP threshold
- `DEBUG` - Debug mode

---

## 📂 modules/ Directory

### `data_loader.py`

**Purpose**: Data loading and preprocessing

**Functions**:
- `load_data(file)` - Load CSV from file or upload
- `preview_data(df, n_rows)` - Display data preview with stats
- `validate_binary_column(df, column)` - Check if column is binary
- `preprocess_binary_column(df, column)` - Convert to 0/1 format

**Features**:
- Handles file paths and uploaded files
- Validates CSV format
- Cleans column names
- Removes empty rows
- Shows column types and statistics

**Lines of Code**: ~90

---

### `bias_detector.py`

**Purpose**: Bias detection algorithms

**Functions**:
- `detect_bias(df, target, sensitive, threshold)` - Main bias detection
- `identify_proxy_features(df, sensitive, correlation_threshold)` - Find proxy variables
- `calculate_feature_importance_for_fairness(df, target, sensitive)` - Feature importance
- `analyze_intersectional_bias(df, target, sensitive_list)` - Multi-attribute bias

**Features**:
- Calculates disparate impact
- Identifies privileged/unprivileged groups
- Detects proxy features
- Analyzes intersectional bias

**Lines of Code**: ~140

---

### `fairness_metrics.py`

**Purpose**: Fairness metric calculations

**Functions**:
- `calculate_fairness_metrics(df, target, sensitive)` - Main metrics calculation
- `calculate_bias_score(disparate_impact, demographic_parity_diff)` - Composite score
- `calculate_statistical_parity(df, target, sensitive)` - Statistical parity
- `calculate_equal_opportunity(df, target, prediction, sensitive)` - TPR gap
- `calculate_predictive_parity(df, target, prediction, sensitive)` - Precision gap

**Metrics Calculated**:
- Group statistics (total, selected, selection rate)
- Disparate impact ratio
- Demographic parity difference
- Bias score (0-100)
- Bias level (Fair/Moderate/Biased)
- Overall selection rate

**Lines of Code**: ~150

---

### `visualizer.py`

**Purpose**: Plotly visualizations

**Functions**:
- `create_selection_rate_chart(results)` - Bar chart of selection rates
- `create_bias_gauge(bias_score)` - Gauge chart for bias score
- `create_correlation_heatmap(df)` - Feature correlation heatmap
- `create_metric_cards(results)` - Streamlit metric cards
- `create_group_comparison_chart(before, after)` - Before/after comparison
- `create_fairness_radar_chart(results)` - Radar chart of metrics

**Visualization Types**:
- Bar charts (Plotly)
- Gauge charts
- Heatmaps
- Radar charts
- Metric cards

**Lines of Code**: ~220

---

### `mitigation.py`

**Purpose**: Bias mitigation strategies

**Functions**:
- `apply_mitigation(df, target, sensitive, method)` - Main mitigation dispatcher
- `apply_smote_resampling(df, target, sensitive)` - SMOTE implementation
- `apply_reweighting(df, target, sensitive)` - Reweighting implementation
- `apply_threshold_optimization(df, score, target, sensitive)` - Threshold optimization
- `compare_metrics(before, after)` - Compare fairness metrics
- `calculate_fairness_cost(original_acc, mitigated_acc, fairness_improvement)` - Cost-benefit

**Strategies**:
1. **SMOTE** - Synthetic sample generation
2. **Reweighting** - Instance weight adjustment
3. **Threshold Optimization** - Group-specific thresholds

**Lines of Code**: ~180

---

### `ai_insights.py`

**Purpose**: AI-powered insights generation

**Functions**:
- `generate_ai_insights(results, sensitive, target, api_key)` - Main insights generator
- `generate_rule_based_insights(results, sensitive, target)` - Fallback rule-based
- `generate_llm_insights(results, sensitive, target, api_key)` - LLM-powered (optional)
- `create_prompt(results, sensitive, target)` - LLM prompt creation
- `parse_llm_response(response_text, results)` - Parse LLM output

**Features**:
- Rule-based insights (default, no API needed)
- Optional LLM integration (Gemini or OpenAI)
- Problem identification
- Detailed explanations
- Mitigation recommendations
- Confidence scoring

**Insight Categories**:
1. Disparate Impact Violation
2. Demographic Parity Gap
3. Moderate Bias
4. System Appears Fair

**Lines of Code**: ~240

---

## 📂 assets/ Directory

### `sample_dataset.csv`

**Purpose**: Example hiring dataset

**Format**:
```csv
age,gender,education,experience,score,hired
25,Male,Bachelor,2,78,1
...
```

**Columns**:
- `age` - Applicant age (numeric)
- `gender` - Gender (Male/Female)
- `education` - Education level (Bachelor/Master/PhD)
- `experience` - Years of experience (numeric)
- `score` - Application score (numeric)
- `hired` - Hiring decision (0/1)

**Statistics**:
- **Rows**: 50
- **Features**: 6
- **Target**: hired (binary)
- **Sensitive Attribute**: gender
- **Use Case**: Demonstrates bias in hiring decisions

---

## 📂 utils/ Directory

### `helpers.py`

**Purpose**: Utility and helper functions

**Functions**:
- `get_column_types(df)` - Categorize columns by type
- `format_percentage(value, decimals)` - Format as percentage
- `calculate_statistics(df, column)` - Basic statistics
- `detect_outliers(df, column, method)` - Outlier detection
- `encode_categorical(df, column, method)` - Categorical encoding
- `safe_division(numerator, denominator, default)` - Safe division
- `normalize_scores(scores, min_val, max_val)` - Normalize scores
- `create_summary_report(results)` - Text summary
- `validate_dataframe(df)` - DataFrame validation

**Categories**:
1. Data type utilities
2. Statistical functions
3. Formatting helpers
4. Validation functions

**Lines of Code**: ~160

---

## 📊 Total Project Statistics

```
Total Files: 12
Total Lines of Code: ~1,700
Documentation Lines: ~1,200
Total Size: ~150 KB (source files)

Breakdown:
- Main Application: 450 lines
- Modules: 1,100 lines  
- Utils: 160 lines
- Documentation: 1,200 lines
```

---

## 🔄 Data Flow

```
User Upload CSV
    ↓
data_loader.py (parse & validate)
    ↓
Session State (store data)
    ↓
fairness_metrics.py (calculate metrics)
    ↓
ai_insights.py (generate insights)
    ↓
visualizer.py (create charts)
    ↓
Display in Streamlit
    ↓
Optional: mitigation.py (apply fixes)
    ↓
Re-calculate metrics
    ↓
Display comparison
```

---

## 🎯 Module Dependencies

```
app.py
 ├── modules/data_loader.py
 ├── modules/bias_detector.py
 ├── modules/fairness_metrics.py
 ├── modules/visualizer.py
 │    └── plotly
 ├── modules/ai_insights.py
 │    ├── (optional) google.generativeai
 │    └── (optional) openai
 ├── modules/mitigation.py
 │    └── imblearn
 └── utils/helpers.py

fairness_metrics.py
 ├── pandas
 ├── numpy
 └── utils/helpers.py

mitigation.py
 ├── pandas
 ├── numpy
 ├── imblearn
 └── sklearn
```

---

## 🚀 Quick File Navigation

**Need to modify...**

- **UI/UX**: Edit `app.py`
- **Metrics calculation**: Edit `modules/fairness_metrics.py`
- **Charts**: Edit `modules/visualizer.py`
- **Bias detection**: Edit `modules/bias_detector.py`
- **Mitigation strategies**: Edit `modules/mitigation.py`
- **AI insights**: Edit `modules/ai_insights.py`
- **Data loading**: Edit `modules/data_loader.py`
- **Utilities**: Edit `utils/helpers.py`
- **Sample data**: Edit `assets/sample_dataset.csv`
- **Dependencies**: Edit `requirements.txt`
- **Configuration**: Edit `.env.example` → `.env`

---

## ✅ All Files Checklist

- [x] `app.py` - Main application
- [x] `requirements.txt` - Dependencies
- [x] `README.md` - Documentation
- [x] `INSTALLATION.md` - Setup guide
- [x] `FILE_STRUCTURE.md` - This file
- [x] `.env.example` - Config template
- [x] `modules/data_loader.py` - Data loading
- [x] `modules/bias_detector.py` - Bias detection
- [x] `modules/fairness_metrics.py` - Metrics
- [x] `modules/visualizer.py` - Visualizations
- [x] `modules/mitigation.py` - Mitigation
- [x] `modules/ai_insights.py` - AI insights
- [x] `assets/sample_dataset.csv` - Sample data
- [x] `utils/helpers.py` - Utilities

**Total: 14 files** ✅

---

**Every file is production-ready and fully functional!** 🚀
