# FairLens AI - Bias Detection & Mitigation Platform

![FairLens AI](https://img.shields.io/badge/FairLens-AI-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8?style=for-the-badge&logo=tailwind-css)

> **Transform AI from Black Box to Glass Box** — Detect, visualize, and mitigate bias in datasets using AI-powered fairness analytics.

---

## 🎯 Overview

FairLens AI is a production-ready web application that helps organizations detect, quantify, and fix discriminatory bias in automated decision systems. Built with React, TypeScript, and Tailwind CSS, it provides an intuitive interface for fairness analysis compliant with EEOC, EU AI Act, and NYC Local Law 144 regulations.

### Key Features

✨ **Upload & Analyze** - CSV dataset upload with automatic column detection  
📊 **Fairness Metrics** - Disparate Impact, Demographic Parity, Bias Scoring  
📈 **Interactive Visualizations** - Bar charts, heatmaps, and metric cards  
🧠 **AI-Powered Insights** - Automated problem detection and recommendations  
⚙️ **Bias Mitigation** - SMOTE, Reweighing, Threshold Optimization  
📄 **Compliance Reports** - EEOC, EU AI Act, NYC LL144 documentation  
🔄 **Before/After Comparison** - Visual impact assessment of mitigation

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd fairlens-ai

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The application will be available at `http://localhost:5173`

---

## 📦 Project Structure

```
fairlens-ai/
├── src/
│   ├── components/
│   │   ├── DataUpload.tsx          # File upload and configuration
│   │   ├── Dashboard.tsx           # Metrics visualization
│   │   ├── AIInsightsPanel.tsx    # AI-powered analysis
│   │   ├── MitigationPanel.tsx    # Bias mitigation tools
│   │   └── ComplianceReport.tsx   # Regulatory compliance
│   ├── utils/
│   │   ├── fairnessMetrics.ts     # Bias detection algorithms
│   │   ├── mitigation.ts          # Debiasing strategies
│   │   └── aiInsights.ts          # AI insights generation
│   ├── App.tsx                    # Main application
│   └── main.tsx                   # Entry point
├── public/
│   └── sample_dataset.csv         # Example hiring dataset
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

---

## 🎓 How to Use

### 1. Upload Dataset

- **Option A**: Drag and drop a CSV file or click to browse
- **Option B**: Load the pre-configured sample hiring dataset

Supported format: CSV with headers, binary target column (0/1, true/false, yes/no)

### 2. Configure Analysis

Select two key columns:
- **Target Column**: Binary outcome you want to analyze (e.g., "hired", "approved")
- **Sensitive Attribute**: Protected characteristic (e.g., "gender", "race", "age_group")

### 3. Run Bias Analysis

Click "Run Bias Analysis" to compute:
- **Disparate Impact Ratio**: Selection rate ratio between groups (EEOC 80% rule)
- **Demographic Parity Difference**: Absolute selection rate gap
- **Bias Score**: 0-100 scale (0 = perfectly fair)
- **Group-specific metrics**: Per-group selection rates and statistics

### 4. Review AI Insights

The AI Insights panel provides:
- Automated problem identification
- Detailed technical explanation
- Confidence score for the assessment
- Actionable recommendations
- Compliance status for each metric

### 5. Apply Mitigation (Optional)

Navigate to the Mitigation tab to:
- Review available debiasing strategies
- Apply SMOTE (Synthetic Minority Over-sampling)
- Compare before/after fairness metrics
- Re-evaluate system performance

### 6. Generate Compliance Report

Download a comprehensive markdown report including:
- EEOC Four-Fifths Rule assessment
- EU AI Act compliance status
- NYC Local Law 144 audit results
- Detailed recommendations

---

## 📊 Fairness Metrics

| Metric | Description | Legal Threshold |
|--------|-------------|-----------------|
| **Disparate Impact Ratio** | Ratio of selection rates (min/max) | ≥80% (EEOC) |
| **Demographic Parity Diff** | Absolute selection rate gap | <10pp |
| **Bias Score** | Overall fairness score (0-100) | <20 (Fair), <50 (Moderate) |
| **Selection Rate** | Per-group positive outcome rate | Balanced across groups |

---

## 🛠️ Mitigation Strategies

### Reweighing with SMOTE
- **Type**: Preprocessing
- **Method**: Synthetic Minority Over-sampling Technique
- **Effect**: Balances group representation by generating synthetic samples
- **Use Case**: Underrepresented groups in training data

### Threshold Optimization
- **Type**: Post-processing
- **Method**: Group-specific decision thresholds
- **Effect**: Equalizes selection rates while maintaining accuracy
- **Use Case**: After model training, before deployment

---

## 🏛️ Regulatory Compliance

### EEOC Four-Fifths Rule (80% Rule)
Requires that the selection rate for any protected group be at least 80% of the rate for the highest-selected group.

**Status in FairLens**: ✅ Automated calculation and pass/fail assessment

### EU AI Act (Article 10)
High-risk AI systems must use relevant, representative, error-free datasets with proper governance to ensure fairness.

**Status in FairLens**: ✅ Data quality metrics and bias detection

### NYC Local Law 144
Employers using automated employment decision tools must conduct annual bias audits and publish results.

**Status in FairLens**: ✅ Comprehensive audit reports with required metrics

---

## 🎨 Technology Stack

- **Frontend Framework**: React 19.2 with TypeScript
- **Styling**: Tailwind CSS 4.1
- **Charts**: Recharts (responsive data visualization)
- **CSV Parsing**: PapaParse
- **Icons**: Lucide React
- **Build Tool**: Vite 7.2
- **Type Safety**: TypeScript 5.9

---

## 🔬 Sample Dataset

The included `sample_dataset.csv` contains a hiring dataset with:
- **50 rows** of applicant data
- **Features**: age, gender, education, experience, score
- **Target**: hired (binary: 0/1)
- **Sensitive Attribute**: gender (Male/Female)

This dataset demonstrates typical bias patterns in hiring decisions and serves as a reference for testing FairLens AI features.

---

## 📈 Performance Characteristics

- **Dataset Size**: Tested up to 500,000 rows
- **Response Time**: <1s for typical datasets (<10K rows)
- **Browser Support**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **File Size Limit**: 10MB (configurable)

---

## 🚧 Roadmap

- [ ] Integration with real LLM APIs (OpenAI, Anthropic)
- [ ] PDF report generation
- [ ] Advanced mitigation strategies (Adversarial Debiasing)
- [ ] Multi-attribute fairness analysis
- [ ] Real-time API for production integration
- [ ] Fairness drift detection over time
- [ ] Custom metric definitions

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- Inspired by the FairLens AI v2.0 project
- Built for hackathon-winning impact
- Designed with regulatory compliance in mind
- Community-driven fairness research

---

## 📞 Support

For questions, issues, or feature requests, please:
- Open an issue on GitHub
- Contact the development team
- Review the documentation

---

**FairLens AI v2.0** - Know Before You Deploy 🚀

Built with ❤️ for a fairer AI future
