# 🛡️ FairLens AI - Bias Detection & Mitigation Platform

**Transform AI from Black Box → Glass Box**

FairLens AI is a production-ready Streamlit application that detects, visualizes, and mitigates bias in datasets using AI-powered fairness analytics.

![Version](https://img.shields.io/badge/version-2.0-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-green.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)

---

## 🎯 Features

### Core Capabilities

✅ **Dataset Upload & Analysis**
- Upload CSV files via drag-and-drop
- Load sample datasets for quick testing
- Auto-detect column types and binary outcomes
- Preview data with statistics

✅ **Bias Detection**
- **Disparate Impact Analysis** - EEOC 80% rule compliance
- **Demographic Parity** - Selection rate gap measurement
- **Bias Scoring** - 0-100 normalized fairness score
- **Group Statistics** - Per-group selection rates

✅ **Interactive Visualizations**
- Selection rate bar charts (Plotly)
- Correlation heatmaps
- Bias score gauges
- Metric cards and dashboards

✅ **AI-Powered Insights**
- Automated problem identification
- Detailed bias explanations
- Mitigation recommendations
- Confidence scoring
- Optional LLM integration (Gemini/OpenAI)

✅ **Bias Mitigation**
- **SMOTE Resampling** - Synthetic minority over-sampling
- **Reweighting** - Instance weight adjustment
- **Threshold Optimization** - Group-specific thresholds
- Before/After comparison

✅ **Compliance Reporting**
- **EEOC** Four-Fifths Rule (80% Rule)
- **EU AI Act** (Article 10 - Data Governance)
- **NYC Local Law 144** (Automated Employment Decision Tools)
- Downloadable compliance reports

---

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- pip package manager

### Installation

```bash
# 1. Clone or download the project
cd fairlens_ai

# 2. Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt
```

### Run the Application

```bash
streamlit run app.py
```

The app will open automatically in your browser at `http://localhost:8501`

---

## 📊 Usage Guide

### Step 1: Upload Data

**Option A: Upload CSV File**
- Click "Choose a CSV file" in the sidebar
- Select your dataset (must have binary target column)

**Option B: Load Sample Data**
- Click "📁 Load Sample Dataset" button
- Uses pre-configured hiring dataset (50 rows)

### Step 2: Configure Analysis

Select from sidebar:
- **Target Column**: Binary outcome (e.g., hired, approved)
- **Sensitive Attribute**: Protected characteristic (e.g., gender, race)

### Step 3: Run Analysis

Click "🚀 Run Bias Analysis" button

### Step 4: Explore Results

Navigate through tabs:

**📊 Dashboard Tab**
- View fairness metrics (Bias Score, Disparate Impact, Parity Gap)
- Interactive charts and visualizations
- Detailed group statistics

**🧠 AI Insights Tab**
- Problem identification
- Technical metric breakdown
- Recommended solutions
- Confidence scores

**⚙️ Mitigation Tab**
- Choose mitigation strategy (SMOTE or Reweighting)
- Apply automated debiasing
- Compare before/after metrics

**📄 Compliance Report Tab**
- EEOC, EU AI Act, NYC LL144 assessments
- Pass/Fail status indicators
- Download full compliance report

---

## 📁 Project Structure

```
fairlens_ai/
│
├── app.py                      # Main Streamlit application
├── requirements.txt            # Python dependencies
├── README.md                   # This file
│
├── modules/
│   ├── data_loader.py         # Data loading and preprocessing
│   ├── bias_detector.py       # Bias detection algorithms
│   ├── fairness_metrics.py    # Fairness metric calculations
│   ├── visualizer.py          # Plotly visualizations
│   ├── mitigation.py          # Bias mitigation strategies
│   └── ai_insights.py         # AI insights generation
│
├── assets/
│   └── sample_dataset.csv     # Sample hiring dataset
│
└── utils/
    └── helpers.py             # Utility functions
```

---

## 🔬 Fairness Metrics Explained

### Disparate Impact Ratio

```
DI = (Unprivileged Group Rate) / (Privileged Group Rate)
```

**EEOC Threshold**: ≥80%
- **Pass**: DI ≥ 0.80
- **Fail**: DI < 0.80

### Demographic Parity Difference

```
DP = |Rate(Group A) - Rate(Group B)|
```

**Recommended Threshold**: <10 percentage points
- **Good**: DP < 0.10
- **Review**: DP ≥ 0.10

### Bias Score (0-100)

Composite metric combining:
- Disparate Impact (60% weight)
- Demographic Parity (40% weight)

**Classification**:
- 0-19: Fair ✅
- 20-49: Moderate ⚠️
- 50-100: Biased ❌

---

## ⚙️ Mitigation Strategies

### 1. SMOTE Resampling

**What it does**:
- Generates synthetic samples for underrepresented groups
- Balances group representation
- Preserves data distribution

**When to use**:
- Imbalanced datasets
- Underrepresented groups
- Need to increase minority samples

### 2. Reweighting

**What it does**:
- Adjusts instance weights to equalize selection rates
- No synthetic data generation
- Maintains original samples

**When to use**:
- Want to preserve original data
- Prefer weight-based approach
- Have sufficient samples per group

### 3. Threshold Optimization

**What it does**:
- Applies group-specific decision thresholds
- Equalizes selection rates across groups
- Post-processing technique

**When to use**:
- Have prediction scores available
- Want to maintain model accuracy
- Need reversible intervention

---

## 🏛️ Regulatory Compliance

### EEOC Four-Fifths Rule (80% Rule)

**Regulation**: U.S. Equal Employment Opportunity Commission

**Requirement**: Selection rate for any group should be at least 80% of the rate for the highest-selected group

**FairLens AI Implementation**: Automated disparate impact calculation and pass/fail assessment

### EU AI Act (Article 10)

**Regulation**: European Union Artificial Intelligence Act

**Requirement**: High-risk AI systems must use relevant, representative, error-free datasets

**FairLens AI Implementation**: Data quality metrics, bias detection, governance documentation

### NYC Local Law 144

**Regulation**: New York City Automated Employment Decision Tools

**Requirement**: Annual bias audits for automated hiring tools, published results

**FairLens AI Implementation**: Comprehensive audit reports with required metrics

---

## 🔧 Configuration

### Environment Variables

Create `.env` file for optional configurations:

```bash
# Optional: Enable LLM API for AI insights
USE_LLM_API=true

# Google Gemini API (optional)
GEMINI_API_KEY=your_gemini_api_key_here

# OR OpenAI API (optional)
OPENAI_API_KEY=your_openai_api_key_here
```

**Note**: Without API keys, the app uses rule-based insights (works perfectly fine!)

---

## 📊 Sample Dataset Format

Your CSV should have:

1. **Headers** in first row
2. **Binary target column** (0/1, yes/no, true/false)
3. **Sensitive attribute column** (gender, race, etc.)
4. **Additional features** (optional)

**Example**:

```csv
age,gender,education,experience,score,hired
25,Male,Bachelor,2,78,1
32,Female,Master,5,82,1
28,Male,Bachelor,3,65,0
...
```

---

## 🎨 Customization

### Modify Visualization Colors

Edit `modules/visualizer.py`:

```python
# Change color schemes
marker=dict(
    color=[...],
    colorscale='RdYlGn',  # Change to 'Viridis', 'Blues', etc.
    ...
)
```

### Adjust Fairness Thresholds

Edit `modules/fairness_metrics.py`:

```python
# Change EEOC threshold from 0.8
disparate_impact_threshold = 0.8  # Modify as needed

# Change demographic parity threshold from 0.1
parity_threshold = 0.1  # Modify as needed
```

### Add Custom Metrics

Create new functions in `modules/fairness_metrics.py`:

```python
def calculate_custom_metric(df, target, sensitive):
    # Your custom fairness metric
    return metric_value
```

---

## 🐛 Troubleshooting

### Issue: "Module not found" errors

**Solution**: Ensure all dependencies are installed
```bash
pip install -r requirements.txt
```

### Issue: CSV upload fails

**Solution**: 
- Ensure CSV has headers
- Check for special characters
- Verify binary target column exists

### Issue: Charts not displaying

**Solution**:
- Update Plotly: `pip install --upgrade plotly`
- Clear browser cache
- Try different browser

### Issue: Slow performance with large datasets

**Solution**:
- Use sampling for preview
- Enable caching (already implemented)
- Consider data reduction

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- Inspired by fairness research in ML
- Built with Streamlit framework
- Visualization powered by Plotly
- Compliant with EEOC, EU AI Act, NYC LL144

---

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Check documentation in code comments
- Review fairness metric explanations above

---

## 🎓 Learning Resources

### Fairness in ML
- [EEOC Guidelines](https://www.eeoc.gov/laws/guidance/questions-and-answers-clarify-and-provide-common-interpretation-uniform-guidelines)
- [EU AI Act](https://artificialintelligenceact.eu/)
- [NYC Local Law 144](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)

### Technical Resources
- [Fairness Definitions Explained](https://fairware.cs.umass.edu/papers/Verma.pdf)
- [IBM AI Fairness 360](https://aif360.mybluemix.net/)
- [Google's ML Fairness](https://developers.google.com/machine-learning/crash-course/fairness/video-lecture)

---

**FairLens AI v2.0** - Know Before You Deploy 🚀

*Built for a fairer AI future* 🛡️
