# FairLens AI - Quick Start (5 Minutes)

## 🚀 Get Running in 3 Commands

```bash
npm install
npm run dev
# Open http://localhost:5173
```

That's it! 🎉

---

## 📊 Try It Now (30 Seconds)

Once the app loads:

1. Click **"Load Sample Data"** button (purple card on right)
2. Click **"Run Bias Analysis"** button (large blue button at bottom)
3. 🎊 You're now viewing bias metrics!

---

## 🎯 5-Minute Walkthrough

### Minute 1: Load Data
- Option A: Click "Load Sample Data" for instant demo
- Option B: Upload your own CSV file with:
  - Headers in first row
  - A binary target column (hired: 0/1)
  - A sensitive attribute (gender: Male/Female)

### Minute 2: Configure
- Select **Target Column** (e.g., "hired")
- Select **Sensitive Attribute** (e.g., "gender")
- Click **"Run Bias Analysis"**

### Minute 3: Review Dashboard
- See **Bias Score** (0-100, lower is better)
- Check **Disparate Impact** (need ≥80%)
- View **selection rate chart** (are groups balanced?)

### Minute 4: AI Insights
- Click **"AI Insights"** tab
- Read the **problem identified**
- Review **recommended solutions**

### Minute 5: Apply Fix
- Click **"Mitigation"** tab
- Click **"Apply Mitigation Strategy"**
- See **before/after comparison**

✅ Done! You've just detected and mitigated bias in a dataset.

---

## 🎨 What You'll See

### 🏠 Landing Page
```
┌─────────────────────────────────────────┐
│  🛡️ FairLens AI                         │
│  Bias Detection & Mitigation Platform   │
├─────────────────────────────────────────┤
│ [Upload Data] [Dashboard] [AI Insights] │
│ [Mitigation] [Compliance]               │
├─────────────────────────────────────────┤
│                                          │
│  📤 Upload Dataset                       │
│  ┌─────────────┐  ┌──────────────┐     │
│  │ Drop CSV    │  │ Load Sample  │     │
│  │ file here   │  │ Dataset      │     │
│  └─────────────┘  └──────────────┘     │
│                                          │
└─────────────────────────────────────────┘
```

### 📊 Dashboard
```
┌─────────────────────────────────────────┐
│  Bias Score  │  Disparate  │  Parity   │
│      42      │  Impact 75% │  Diff 15pp│
│  Moderate ⚠  │    FAIL ❌   │  Review ⚠ │
├─────────────────────────────────────────┤
│  Selection Rate by Group                │
│  ████████████ Male   60%                │
│  ████████ Female   45%                  │
└─────────────────────────────────────────┘
```

### 🧠 AI Insights
```
┌─────────────────────────────────────────┐
│  🧠 AI-Powered Analysis                 │
│  Confidence: 92%                        │
├─────────────────────────────────────────┤
│  ⚠️ Problem: Disparate Impact Violation │
│                                          │
│  The selection rate ratio is 75%,       │
│  failing the EEOC 80% Rule...           │
│                                          │
│  💡 Recommended Solution:                │
│  Apply SMOTE to balance representation  │
└─────────────────────────────────────────┘
```

---

## 📝 Your CSV Format

### Example: Hiring Dataset
```csv
age,gender,education,experience,score,hired
25,Male,Bachelor,2,78,1
32,Female,Master,5,82,1
28,Male,Bachelor,3,65,0
```

### Requirements
- ✅ First row = column names
- ✅ Binary target column (0/1, yes/no, true/false)
- ✅ Sensitive attribute column (e.g., gender, race)
- ✅ CSV format (comma-separated)
- ✅ Max 10MB file size

---

## 🎯 Key Features at a Glance

| Feature | What It Does | Where to Find |
|---------|-------------|---------------|
| **Upload** | Load CSV data | Upload Data tab |
| **Analysis** | Detect bias | Dashboard tab |
| **AI Insights** | Get recommendations | AI Insights tab |
| **Mitigation** | Fix bias | Mitigation tab |
| **Compliance** | Generate reports | Compliance tab |

---

## 🔢 Metrics Explained (Simple)

### Bias Score (0-100)
- **0-19**: ✅ Fair - You're good!
- **20-49**: ⚠️ Moderate - Keep an eye on it
- **50-100**: ❌ Biased - Fix this before deploying

### Disparate Impact (%)
- **≥80%**: ✅ Pass (legal requirement)
- **<80%**: ❌ Fail (potential violation)

### What "Fair" Means
Groups should be selected at roughly equal rates.

**Example:**
- If 60% of males are hired
- Then ~48-60% of females should be hired
- (At least 48% = 80% of 60%)

---

## 🚨 Common Questions

### "What CSV should I use?"
Any dataset with:
- A decision/outcome column (hired, approved, admitted)
- A demographic column (gender, race, age_group)

### "What if I don't have data?"
Click "Load Sample Data" to try with a pre-loaded hiring dataset!

### "What's a good bias score?"
- Below 20 = Fair ✅
- Below 50 = Acceptable ⚠️
- Above 50 = Fix it ❌

### "Can I trust the AI insights?"
Yes! Uses industry-standard metrics (EEOC, EU AI Act, NYC LL144).

### "Is my data safe?"
100% safe. All processing happens in your browser. Nothing is uploaded to any server.

---

## 🎓 Next Steps

### After your first analysis:
1. ✅ Check **all 3 tabs** (Dashboard, AI Insights, Mitigation)
2. ✅ Try **applying mitigation** (Mitigation tab)
3. ✅ Download a **compliance report** (Compliance tab, Download button)
4. ✅ Upload **your own dataset** (Upload Data tab)

### Learn more:
- 📚 **Full User Guide** → See `USER_GUIDE.md`
- 🏗️ **Architecture** → See `ARCHITECTURE.md`
- 🚀 **Deployment** → See `DEPLOYMENT.md`
- ✨ **All Features** → See `FEATURES.md`

---

## 💡 Pro Tips

### Tip 1: Auto-Detection
FairLens automatically suggests target/sensitive columns based on common names. Check the dropdowns after upload!

### Tip 2: Correlation Panel
Scroll down in Dashboard to see which features correlate with your target. High correlation might indicate proxy bias.

### Tip 3: Before/After
After applying mitigation, the Mitigation tab shows side-by-side comparison. Look for the green improvements!

### Tip 4: Download Reports
Top-right header has "Download Report" button (after analysis). Great for documentation.

### Tip 5: Multiple Runs
You can upload different datasets or try different column combinations. Each run is independent.

---

## 🐛 Something Not Working?

### Upload Issues
- **Error parsing**: Check your CSV has headers and valid format
- **No columns shown**: Ensure first row contains column names
- **File too large**: Max 10MB (try sampling your data)

### Analysis Issues
- **Button disabled**: Select both target column AND sensitive attribute
- **Weird results**: Double-check you selected the right columns
- **No chart**: Refresh page and try again

### Need Help?
1. Check the **Troubleshooting** section in `USER_GUIDE.md`
2. Open an issue on GitHub
3. Review the console (F12) for error messages

---

## 🎉 You're Ready!

**That's all you need to get started with FairLens AI!**

```bash
# Remember these 3 commands:
npm install    # One-time setup
npm run dev    # Start app
npm run build  # Build for production
```

**Have fun detecting and fixing bias!** 🚀

---

## 📊 Quick Reference Card

```
┌─────────────────────────────────────────────────┐
│              FAIRLENS AI CHEAT SHEET            │
├─────────────────────────────────────────────────┤
│ SETUP:                                          │
│   npm install && npm run dev                    │
│                                                  │
│ LOAD DATA:                                      │
│   ✓ Upload CSV or Load Sample                  │
│   ✓ Select Target + Sensitive Attribute        │
│   ✓ Click "Run Bias Analysis"                  │
│                                                  │
│ METRICS:                                        │
│   • Bias Score: 0-100 (lower = fairer)         │
│   • Disparate Impact: need ≥80%                │
│   • Demographic Parity: want <10pp             │
│                                                  │
│ TABS:                                           │
│   1️⃣ Upload Data - Load CSV                     │
│   2️⃣ Dashboard - View metrics                   │
│   3️⃣ AI Insights - Get recommendations          │
│   4️⃣ Mitigation - Apply fixes                   │
│   5️⃣ Compliance - Generate reports              │
│                                                  │
│ FIX BIAS:                                       │
│   Mitigation tab → Apply Mitigation Strategy   │
│                                                  │
│ EXPORT:                                         │
│   Top-right → Download Report                  │
└─────────────────────────────────────────────────┘
```

**Print this and keep it handy!** 📌

---

**Questions?** Check the full documentation in the repo.

**Ready to build fairer AI?** Let's go! 🚀
