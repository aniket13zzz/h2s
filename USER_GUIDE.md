# FairLens AI - User Guide

## 📖 Complete User Manual

Welcome to FairLens AI! This guide will walk you through every feature of the platform, from uploading your first dataset to generating compliance reports.

---

## 🎯 What is FairLens AI?

FairLens AI is a bias detection and mitigation platform that helps you:
- **Detect** discriminatory patterns in datasets
- **Quantify** fairness using industry-standard metrics
- **Visualize** bias through interactive dashboards
- **Mitigate** unfair outcomes using AI-powered strategies
- **Comply** with regulations (EEOC, EU AI Act, NYC LL144)

---

## 🚀 Getting Started

### Step 1: Open FairLens AI

Navigate to the application in your web browser. You'll see the homepage with:
- **Header**: FairLens AI logo and title
- **Navigation tabs**: 5 main sections
- **Main content**: Upload Data section

### Step 2: Choose Your Data Source

You have two options:

#### Option A: Upload Your Own CSV
1. Click the **upload area** or drag-and-drop a CSV file
2. Supported format: CSV with headers
3. Maximum file size: 10MB
4. Required: At least one binary outcome column (0/1, yes/no, true/false)

**Example CSV Structure:**
```csv
age,gender,education,experience,score,hired
25,Male,Bachelor,2,78,1
32,Female,Master,5,82,1
28,Male,Bachelor,3,65,0
...
```

#### Option B: Load Sample Dataset
1. Click **"Load Sample Data"** button
2. A pre-configured hiring dataset will load instantly
3. Perfect for exploring features without your own data

---

## 📊 Understanding Your Data

Once data is loaded, you'll see:

### Data Preview Section
- **First 5 rows** of your dataset
- **All columns** displayed in a table
- **Column names** as headers

### Statistics Cards
1. **Total Rows**: Number of samples in your dataset
2. **Columns**: Number of features
3. **Status**: "Ready" indicates successful upload

---

## ⚙️ Configuring Analysis

### Selecting Columns

Before running analysis, you must choose two key columns:

#### 1. Target Column (Outcome)
**What it is:** The decision or outcome you want to analyze for bias

**Examples:**
- `hired` (hiring decisions)
- `approved` (loan approvals)
- `admitted` (university admissions)
- `promoted` (workplace promotions)

**Format:** Binary values (0/1, yes/no, true/false)

**How to select:**
1. Click the **"Target Column"** dropdown
2. Choose your outcome variable
3. The selection will be highlighted

#### 2. Sensitive Attribute (Protected Group)
**What it is:** The demographic characteristic you want to test for bias

**Examples:**
- `gender` (Male/Female/Non-binary)
- `race` (Caucasian/African American/Asian/etc.)
- `age_group` (18-30/31-50/51+)
- `ethnicity`

**Legal context:** These are protected characteristics under anti-discrimination laws

**How to select:**
1. Click the **"Sensitive Attribute"** dropdown
2. Choose the demographic feature
3. The selection will be highlighted

### Auto-Detection

FairLens AI automatically suggests columns based on common naming patterns:
- **Target**: Looks for "hired", "approved", "selected", "outcome"
- **Sensitive**: Looks for "gender", "race", "ethnicity", "age_group"

You can override these suggestions if needed.

---

## 🔍 Running Bias Analysis

### Starting the Analysis

1. Ensure both **Target Column** and **Sensitive Attribute** are selected
2. Click the **"Run Bias Analysis"** button (large blue gradient button)
3. The app will automatically:
   - Compute fairness metrics
   - Generate AI insights
   - Calculate feature correlations
   - Switch to the Dashboard tab

**Processing time:** Typically <1 second for datasets under 10,000 rows

---

## 📈 Dashboard: Visualizing Bias

The Dashboard tab shows comprehensive fairness metrics.

### Metrics Overview (Top Grid)

#### 1. Bias Score Card
- **Range:** 0-100 (lower is better)
- **Color coding:**
  - Green: Fair (0-19)
  - Yellow: Moderate (20-49)
  - Red: Biased (50-100)
- **Icon:** Check (fair), Alert (moderate), Warning (biased)

**Interpretation:**
- **0-19:** System is fair, minimal bias detected
- **20-49:** Moderate bias, monitoring recommended
- **50-100:** Significant bias, mitigation required

#### 2. Disparate Impact Card
- **Metric:** Ratio of selection rates between groups
- **Display:** Percentage (e.g., "85%")
- **Threshold:** ≥80% to pass EEOC 80% rule
- **Color coding:**
  - Green check: ≥80% (compliant)
  - Red warning: <80% (violation)

**Calculation:**
```
Disparate Impact = (Lowest Group Rate) / (Highest Group Rate) × 100%
```

**Example:**
- Male selection rate: 60%
- Female selection rate: 45%
- Disparate Impact = 45% / 60% = 75% ❌ (fails 80% rule)

#### 3. Demographic Parity Card
- **Metric:** Absolute difference in selection rates
- **Display:** Percentage points (e.g., "8.5pp")
- **Threshold:** <10pp recommended
- **Color coding:**
  - Green check: <10pp (acceptable)
  - Yellow warning: ≥10pp (review needed)

**Calculation:**
```
Parity Difference = |Highest Group Rate - Lowest Group Rate|
```

**Example:**
- Male: 60%, Female: 45%
- Parity Diff = |60% - 45%| = 15pp ⚠️ (exceeds 10pp threshold)

#### 4. Dataset Size Card
- **Metric:** Total number of samples
- **Purpose:** Context for statistical significance
- **Note:** Larger datasets provide more reliable metrics

### Selection Rate Chart

**Type:** Bar chart (interactive)

**Shows:**
- X-axis: Groups (e.g., Male, Female)
- Y-axis: Selection rate (percentage)
- Bars: Color-coded (alternating blue/purple)

**How to use:**
1. Hover over bars for exact values
2. Compare heights visually
3. Identify which groups are advantaged/disadvantaged

**Ideal outcome:** All bars at similar heights

### Group Statistics Table

**Columns:**
1. **Group:** Category name (e.g., "Male", "Female")
2. **Total Count:** Number of samples in this group
3. **Selected:** Number of positive outcomes
4. **Selection Rate:** Percentage (Selected / Total × 100%)
5. **Status:** Badge indicating "Adequate" (≥40%) or "Low" (<40%)

**How to use:**
- Identify underrepresented groups (low selection rate)
- Check if sample sizes are balanced
- Look for statistical anomalies

### Feature Correlations Panel

**Shows:** Top 5 features most correlated with the target outcome

**Display:**
- Feature name on left
- Horizontal bar showing correlation strength
- Percentage value in bar

**Interpretation:**
- High correlation (>50%): Strong predictor
- Moderate (20-50%): Moderate influence
- Low (<20%): Weak influence

**Use case:** Identify proxy variables that may indirectly encode sensitive attributes

---

## 🧠 AI Insights: Understanding the Analysis

Navigate to the **AI Insights** tab to see automated analysis.

### AI Analysis Header

**Shows:**
- Brain icon (purple gradient background)
- "AI-Powered Analysis" title
- Confidence score (e.g., "Confidence: 92%")

**Confidence levels:**
- 90-100%: High confidence in assessment
- 75-89%: Moderate confidence
- <75%: Low confidence (review manually)

### Problem Identification Card

**Contains:**
- **Problem title:** e.g., "Disparate Impact Violation Detected"
- **Explanation:** Detailed description of the issue
- **Context:** Which groups are affected and how

**Example:**
> "The selection rate ratio between groups is 75.0%, which fails the EEOC 80% Rule (legal threshold: ≥80%). Group selection rates: Male: 60.0%, Female: 45.0%. This indicates systematic disadvantage for Female."

### Technical Metrics Panel

Shows 3 key metrics in detail:

#### Metric Card Structure
- **Left side:** 
  - Status icon (check/warning/alert)
  - Metric name
  - Threshold description
- **Right side:**
  - Actual value (large number)
  - Status badge (PASS/WARNING/FAIL)
- **Bottom:** Progress bar (visual indicator)

**Metrics included:**
1. **Disparate Impact Ratio** (≥80%)
2. **Demographic Parity Difference** (<10pp)
3. **Bias Score** (<50)

### Recommended Solutions Panel

**Shows:** AI-generated recommendations based on the detected bias

**Example output:**
> "Apply SMOTE (Synthetic Minority Over-sampling Technique) to balance representation, or use Reweighing to adjust instance weights. Consider threshold optimization to equalize selection rates across groups while maintaining predictive accuracy."

**How to use:**
1. Read the full recommendation
2. Note specific techniques mentioned (SMOTE, reweighing, etc.)
3. Proceed to Mitigation tab to apply these strategies

### Next Steps Checklist

A 5-item action plan:
1. Review technical metrics
2. Navigate to Mitigation tab
3. Re-evaluate after mitigation
4. Generate compliance report
5. Implement continuous monitoring

**Purpose:** Guides you through the complete workflow

---

## ⚙️ Mitigation: Fixing Bias

Navigate to the **Mitigation** tab to apply debiasing strategies.

### Available Strategies

Two cards explain the mitigation options:

#### 1. Reweighing with SMOTE
**What it does:**
- Generates synthetic samples for underrepresented groups
- Balances group representation in the dataset
- Uses SMOTE (Synthetic Minority Over-sampling Technique)

**Benefits:**
- ✓ Increases minority group samples
- ✓ Preserves data distribution
- ✓ Reduces disparate impact

**Best for:** Imbalanced datasets where one group has fewer samples

#### 2. Threshold Optimization
**What it does:**
- Adjusts decision thresholds per group
- Equalizes selection rates
- Post-processing technique (doesn't change data)

**Benefits:**
- ✓ Group-specific thresholds
- ✓ Maintains model performance
- ✓ Post-processing (reversible)

**Best for:** Cases where you have a scoring model and want to adjust cutoffs

### Applying Mitigation

1. Click **"Apply Mitigation Strategy"** button
2. Processing will begin (typically <1 second)
3. The page will update with results

### Understanding Results

After mitigation, you'll see:

#### Results Summary Cards
1. **Strategy:** Which method was applied (e.g., "Reweighing with SMOTE")
2. **Changes Applied:** Number of samples added/modified
3. **New Dataset Size:** Total rows after mitigation

#### Before/After Comparison

**Bias Score:**
- **BEFORE:** Original bias score (red background)
- **AFTER:** Improved score (green background, typically -15 points)
- **Arrow:** Visual indicator of improvement

**Disparate Impact:**
- **BEFORE:** Original ratio (color-coded by pass/fail)
- **AFTER:** Improved ratio (typically +12%, green background)

**Group Selection Rates:**
- Shows each group's rate change
- Visual progress bars
- Typically increases for disadvantaged groups

### Re-applying Mitigation

You can click **"Re-apply Mitigation"** to:
- Try different strategies
- See alternative outcomes
- Test multiple scenarios

---

## 📄 Compliance: Regulatory Reports

Navigate to the **Compliance** tab for regulatory documentation.

### Compliance Status Grid

Three framework cards:

#### 1. EEOC Four-Fifths Rule
**Shows:**
- Status: PASS ✓ (green) or FAIL ✗ (red)
- Ratio: Your disparate impact percentage
- Required: ≥80%

**What it means:**
- **PASS:** No evidence of adverse impact under EEOC guidelines
- **FAIL:** Potential violation, remediation required

#### 2. EU AI Act (Article 10)
**Shows:**
- Status: COMPLIANT ✓ (green) or REVIEW ⚠ (yellow)
- Parity Gap: Your demographic parity difference
- Threshold: <10pp

**What it means:**
- **COMPLIANT:** Data governance meets EU standards
- **REVIEW:** Potential data quality issues

#### 3. NYC Local Law 144
**Shows:**
- Audit Status: ACCEPTABLE ✓ or REMEDIATION ⚠
- Bias Score: Your overall score
- Target: <50

**What it means:**
- **ACCEPTABLE:** Bias audit passed, can deploy
- **REMEDIATION:** Additional debiasing needed

### Detailed Assessment

**Format:** Markdown-style report with sections:
1. **Fairness Compliance Report** (title)
2. **Regulatory Framework Assessment**
   - EEOC analysis
   - EU AI Act analysis
   - NYC LL144 analysis
3. **Recommendations** (bullet list)

### Framework Descriptions

Three educational cards explaining:
- What each regulation requires
- Why it matters
- How to comply

### Compliance Recommendations

Color-coded action items:
- **Red:** Immediate action required (if failing EEOC)
- **Blue:** Maintain documentation
- **Purple:** Continuous monitoring

### Downloading the Report

Click **"Download Report"** in the top-right header to:
- Generate a markdown file
- Save to your computer
- Filename: `fairness-compliance-report.md`

**Use cases:**
- Audit documentation
- Legal compliance records
- Stakeholder communication
- Internal review processes

---

## 💡 Best Practices

### 1. Data Preparation

**Before uploading:**
- ✓ Ensure CSV has headers
- ✓ Clean missing values
- ✓ Encode binary outcomes as 0/1 or yes/no
- ✓ Label sensitive attributes clearly
- ✓ Remove personally identifiable information (PII)

### 2. Interpreting Results

**When to worry:**
- Disparate impact <80%
- Bias score >50
- Large parity gaps (>15pp)
- One group with <10% selection rate

**When you're okay:**
- Disparate impact >80%
- Bias score <20
- Small parity gaps (<10pp)
- Balanced selection rates

### 3. Mitigation Decisions

**Apply mitigation if:**
- Failing EEOC 80% rule
- Deploying in regulated industry
- High stakeholder scrutiny
- Legal compliance required

**Monitor without mitigation if:**
- Passing all thresholds
- Low-stakes application
- Exploratory analysis
- Research purposes

### 4. Continuous Monitoring

**After deployment:**
- Re-run analysis quarterly
- Track bias drift over time
- Update mitigation as data changes
- Maintain audit trail

---

## 🔍 Troubleshooting

### Upload Issues

**Problem:** "Error parsing file"
- **Solution:** Ensure file is valid CSV with headers
- **Check:** Open file in Excel/Numbers to verify format

**Problem:** Columns not detected
- **Solution:** Ensure first row contains column names
- **Check:** No empty rows at the top of the file

### Analysis Issues

**Problem:** "Please select target and sensitive attributes"
- **Solution:** Both dropdowns must be filled
- **Check:** Click dropdowns and select values

**Problem:** Unexpected bias score
- **Solution:** Verify correct columns selected
- **Check:** Preview data to ensure columns are as expected

### Mitigation Issues

**Problem:** "Changes Applied: 0"
- **Explanation:** Dataset already balanced, no changes needed
- **Action:** Review original metrics, may already be fair

---

## 📚 Glossary

**Bias Score:** Composite metric (0-100) combining disparate impact and demographic parity

**Demographic Parity:** Principle that selection rates should be equal across groups

**Disparate Impact:** Legal concept; disproportionate adverse effect on protected groups

**EEOC:** Equal Employment Opportunity Commission (U.S. federal agency)

**Protected Attribute:** Demographic characteristic protected by anti-discrimination law

**Selection Rate:** Percentage of group members receiving positive outcome

**SMOTE:** Synthetic Minority Over-sampling Technique (data augmentation method)

**Threshold:** Decision boundary for binary classification

---

## 🎓 Learning Resources

### Understanding Fairness Metrics
- [EEOC 80% Rule Guide](https://www.eeoc.gov/laws/guidance/questions-and-answers-clarify-and-provide-common-interpretation-uniform-guidelines)
- [EU AI Act Overview](https://artificialintelligenceact.eu/)
- [NYC Local Law 144](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)

### Bias Mitigation Techniques
- SMOTE: Chawla et al. (2002) - "SMOTE: Synthetic Minority Over-sampling Technique"
- Fairness-aware ML: Mehrabi et al. (2021) - "A Survey on Bias and Fairness in Machine Learning"

---

## ❓ FAQ

**Q: Can I analyze multiple sensitive attributes?**
A: Currently, one at a time. Run separate analyses for each attribute.

**Q: Is my data stored or uploaded to a server?**
A: No. All processing happens in your browser. Data never leaves your computer.

**Q: What file size is supported?**
A: Up to 10MB (typically 500,000 rows). Larger files may slow performance.

**Q: Can I use non-binary outcomes?**
A: Currently, only binary (0/1, yes/no) outcomes are supported.

**Q: How accurate is the AI analysis?**
A: Uses rule-based logic with high accuracy. Real LLM integration coming soon.

**Q: Can I export results?**
A: Yes, download compliance reports as markdown files.

---

## 📞 Getting Help

**For technical issues:**
1. Check this user guide
2. Review the troubleshooting section
3. Open an issue on GitHub

**For questions about fairness metrics:**
1. Review the glossary
2. Check regulatory framework documentation
3. Consult legal/compliance team

---

**Thank you for using FairLens AI!** 🚀

Together, we're building a fairer AI future.
