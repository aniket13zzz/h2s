# 🚀 FairLens AI - Installation Guide

Complete step-by-step installation instructions for FairLens AI Streamlit application.

---

## 📋 Prerequisites

### Required Software

1. **Python 3.8 or higher**
   - Check: `python --version` or `python3 --version`
   - Download: https://www.python.org/downloads/

2. **pip (Python package manager)**
   - Usually comes with Python
   - Check: `pip --version`

3. **Git** (optional, for cloning)
   - Check: `git --version`
   - Download: https://git-scm.com/

---

## 💻 Installation Methods

### Method 1: Quick Install (Recommended)

```bash
# 1. Navigate to project directory
cd fairlens_ai

# 2. Install dependencies
pip install -r requirements.txt

# 3. Run the application
streamlit run app.py
```

**That's it!** The app will open at `http://localhost:8501`

---

### Method 2: Virtual Environment (Best Practice)

**For Windows:**

```bash
# 1. Create virtual environment
python -m venv venv

# 2. Activate virtual environment
venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run application
streamlit run app.py
```

**For Mac/Linux:**

```bash
# 1. Create virtual environment
python3 -m venv venv

# 2. Activate virtual environment
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run application
streamlit run app.py
```

**To deactivate virtual environment later:**
```bash
deactivate
```

---

### Method 3: Using conda

```bash
# 1. Create conda environment
conda create -n fairlens python=3.10

# 2. Activate environment
conda activate fairlens

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run application
streamlit run app.py
```

---

## 🔧 Configuration (Optional)

### API Keys for AI Insights

FairLens AI works perfectly with rule-based insights (no API needed).

If you want to use LLM-powered insights:

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your API key:
   ```bash
   USE_LLM_API=true
   GEMINI_API_KEY=your_api_key_here
   # OR
   OPENAI_API_KEY=your_api_key_here
   ```

3. Install LLM package:
   ```bash
   # For Google Gemini
   pip install google-generativeai
   
   # OR for OpenAI
   pip install openai
   ```

**Note**: This step is completely optional!

---

## ✅ Verify Installation

### Check 1: Dependencies Installed

```bash
pip list | grep streamlit
pip list | grep pandas
pip list | grep plotly
```

You should see package versions listed.

### Check 2: Run Application

```bash
streamlit run app.py
```

Expected output:
```
You can now view your Streamlit app in your browser.

Local URL: http://localhost:8501
Network URL: http://192.168.x.x:8501
```

### Check 3: Test Functionality

1. Click "📁 Load Sample Dataset"
2. Click "🚀 Run Bias Analysis"
3. You should see dashboard with metrics

If all 3 checks pass: ✅ **Installation successful!**

---

## 🐛 Troubleshooting

### Issue: "python: command not found"

**Solution**: Python not installed or not in PATH
```bash
# Check if python3 works instead
python3 --version

# If yes, use python3 for all commands
python3 -m venv venv
```

### Issue: "pip: command not found"

**Solution**: pip not installed
```bash
# On Mac/Linux
python3 -m ensurepip --upgrade

# On Windows (as administrator)
python -m ensurepip --upgrade
```

### Issue: "ModuleNotFoundError: No module named 'streamlit'"

**Solution**: Dependencies not installed
```bash
# Make sure you're in the right directory
cd fairlens_ai

# Reinstall dependencies
pip install -r requirements.txt
```

### Issue: "Permission denied" errors

**Solution**: Use virtual environment or install for user
```bash
# Option 1: Use virtual environment (recommended)
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

# Option 2: Install for current user only
pip install --user -r requirements.txt
```

### Issue: Port 8501 already in use

**Solution**: Change port
```bash
streamlit run app.py --server.port 8502
```

Or kill the process using port 8501:

**Windows:**
```bash
netstat -ano | findstr :8501
taskkill /PID [PID_NUMBER] /F
```

**Mac/Linux:**
```bash
lsof -ti:8501 | xargs kill
```

### Issue: Slow installation

**Solution**: Use faster mirror
```bash
pip install -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple
```

### Issue: SSL certificate errors

**Solution**: Upgrade pip and certificates
```bash
pip install --upgrade pip
pip install --upgrade certifi
```

---

## 📦 Package Versions

Minimum required versions (from requirements.txt):

```
streamlit >= 1.28.0
pandas >= 2.0.0
numpy >= 1.24.0
scikit-learn >= 1.3.0
imbalanced-learn >= 0.11.0
plotly >= 5.17.0
matplotlib >= 3.7.0
```

---

## 🔄 Updating

To update to latest versions:

```bash
pip install --upgrade -r requirements.txt
```

To update specific package:

```bash
pip install --upgrade streamlit
```

---

## 🗑️ Uninstallation

### Remove Virtual Environment

```bash
# Deactivate first
deactivate

# Then remove folder
rm -rf venv  # Mac/Linux
rmdir /s venv  # Windows
```

### Uninstall Packages

```bash
pip uninstall -r requirements.txt -y
```

---

## 🌐 Deployment

### Local Network Access

To access from other devices on your network:

```bash
streamlit run app.py --server.address 0.0.0.0
```

Then visit from other devices:
```
http://YOUR_IP_ADDRESS:8501
```

### Production Deployment

See **DEPLOYMENT.md** for:
- Streamlit Cloud deployment
- Docker deployment
- AWS/GCP/Azure deployment
- Heroku deployment

---

## ✅ Installation Checklist

- [ ] Python 3.8+ installed
- [ ] pip package manager available
- [ ] Virtual environment created (recommended)
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] Application runs (`streamlit run app.py`)
- [ ] Sample data loads successfully
- [ ] Bias analysis completes
- [ ] Charts display correctly

---

## 🎓 Next Steps

After successful installation:

1. **Read README.md** - Full feature documentation
2. **Try sample dataset** - Test all features
3. **Upload your data** - Analyze real datasets
4. **Customize settings** - Edit `.env` file
5. **Explore code** - Understand the implementation

---

## 📞 Getting Help

If you encounter issues:

1. Check this troubleshooting guide
2. Review error messages carefully
3. Search GitHub issues
4. Open new issue with:
   - Python version
   - Operating system
   - Error message
   - Steps to reproduce

---

**Installation takes ~5 minutes** ⏱️

**Ready to detect bias!** 🚀
