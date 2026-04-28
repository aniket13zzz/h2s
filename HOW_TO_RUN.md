# 🚀 HOW TO RUN FAIRLENS AI - Complete Guide

## ⚡ Quick Start (Most Users - 2 Commands)

```bash
# 1. Install dependencies (one-time, ~30 seconds)
npm install

# 2. Start the app (~2 seconds)
npm run dev
```

**Done!** Open your browser to **http://localhost:5173** 🎉

---

## 📋 Detailed Steps

### Step 1: Prerequisites

You need **Node.js** installed on your computer.

**Check if you have it:**
```bash
node --version
```

**If you see a version number (like v18.x or v20.x):** ✅ You're good!

**If you get an error:** ❌ Install Node.js first

**To install Node.js:**
1. Visit https://nodejs.org/
2. Download the **LTS version** (recommended)
3. Run the installer
4. Restart your terminal/command prompt

### Step 2: Install Dependencies

Open your terminal in the project folder and run:

```bash
npm install
```

**What this does:**
- Downloads all required packages (~138 packages)
- Takes about 30 seconds
- Creates a `node_modules` folder
- Only needed **once** (or after updates)

**Expected output:**
```
added 138 packages, and audited 138 packages in 6s
```

### Step 3: Start Development Server

```bash
npm run dev
```

**What this does:**
- Starts a local web server
- Compiles the React app
- Opens on port 5173
- Enables hot-reload (auto-refresh on code changes)

**Expected output:**
```
VITE v7.2.4  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 4: Open in Browser

**Option A:** Click the link in terminal (Ctrl/Cmd + Click)

**Option B:** Manually open: http://localhost:5173

**Option C:** VS Code will often show a popup "Open in Browser"

### Step 5: Start Using FairLens AI! 🎉

1. Click **"Load Sample Data"** (purple card on right)
2. Click **"Run Bias Analysis"** (large blue button)
3. View the beautiful dashboard with metrics!

---

## 🎯 In VS Code

### Method 1: Integrated Terminal

1. Open VS Code
2. Press `` Ctrl + ` `` (backtick) to open terminal
3. Run: `npm install`
4. Run: `npm run dev`
5. Ctrl+Click the URL to open browser

### Method 2: Run Task

1. Press `Ctrl + Shift + P`
2. Type "Tasks: Run Task"
3. Select "npm: dev"
4. Browser opens automatically

### Method 3: Debug Mode

1. Press `F5`
2. Select "npm"
3. Type "dev"
4. App starts with debugging enabled

---

## 🌐 Deploy to Web (Optional)

### Vercel (Easiest - Free)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**Result:** Live URL like `https://fairlens-ai.vercel.app`

### Netlify (Also Easy - Free)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

**Result:** Live URL like `https://fairlens-ai.netlify.app`

---

## 🐛 Troubleshooting

### Problem: "npm: command not found"

**Solution:** Install Node.js from https://nodejs.org/

### Problem: "Port 5173 already in use"

**Solution 1:** Kill the process
```bash
# On Mac/Linux
lsof -ti:5173 | xargs kill

# On Windows
netstat -ano | findstr :5173
taskkill /PID [PID_NUMBER] /F
```

**Solution 2:** Use a different port
```bash
npm run dev -- --port 3000
```

### Problem: "Module not found" errors

**Solution:** Clean install
```bash
rm -rf node_modules package-lock.json
npm install
```

### Problem: Blank page in browser

**Solutions:**
1. Hard refresh: `Ctrl + Shift + R` (or `Cmd + Shift + R`)
2. Clear browser cache
3. Try incognito/private window
4. Check browser console (F12) for errors

### Problem: "EACCES: permission denied"

**Solution:** Fix npm permissions or use sudo (Mac/Linux only)
```bash
sudo npm install
```

---

## 📱 Access from Phone/Tablet

### On Same WiFi Network:

1. Start dev server: `npm run dev -- --host`
2. Note the **Network** URL (e.g., `http://192.168.1.5:5173`)
3. Open that URL on your phone/tablet

**Example:**
```
➜  Local:   http://localhost:5173/
➜  Network: http://192.168.1.100:5173/   ← Use this on phone
```

---

## 🔧 Different Run Modes

### Development (Hot Reload)
```bash
npm run dev
```
- Best for development
- Auto-refreshes on changes
- Shows detailed errors

### Production Preview
```bash
npm run build
npm run preview
```
- Tests production build
- Optimized performance
- Smaller bundle size

### Production Build Only
```bash
npm run build
```
- Creates `dist/index.html`
- Single optimized file
- Upload anywhere

---

## 📊 What If I Want Streamlit?

**Important:** This is **NOT** a Streamlit app. It's React-based.

If you run:
```bash
streamlit run streamlit_app.py
```

You'll see a **helper page** explaining why this is React, not Streamlit.

**To actually run FairLens AI, use:**
```bash
npm run dev
```

See **STREAMLIT_README.md** for full explanation.

---

## ✅ Verification Checklist

After starting the app, verify:

- [ ] Browser opens to http://localhost:5173
- [ ] You see "FairLens AI" header with shield logo
- [ ] Background has animated purple particles
- [ ] You can click tabs (Upload, Analytics, AI Insights, etc.)
- [ ] "Load Sample Data" button exists
- [ ] Page looks modern with glassmorphic design

If all ✅, you're good to go!

---

## 🎓 Next Steps

### First Time Users:

1. ✅ Run `npm run dev`
2. ✅ Click "Load Sample Data"
3. ✅ Click "Run Bias Analysis"
4. ✅ Explore all 5 tabs
5. ✅ Try uploading your own CSV

### Developers:

1. ✅ Read **ARCHITECTURE.md** (technical details)
2. ✅ Read **FEATURES.md** (all features)
3. ✅ Explore `src/` folder (source code)
4. ✅ Modify and see hot-reload in action

### Deployment:

1. ✅ Read **DEPLOYMENT.md** (6 deployment options)
2. ✅ Choose platform (Vercel recommended)
3. ✅ Deploy with one command
4. ✅ Share your live URL!

---

## 💡 Pro Tips

### Tip 1: Keep Dev Server Running
- Leave `npm run dev` running
- Make code changes
- Browser auto-refreshes
- No need to restart

### Tip 2: Use Two Terminals
- Terminal 1: `npm run dev` (keep running)
- Terminal 2: Other commands (git, build, etc.)

### Tip 3: Production Testing
```bash
npm run build && npm run preview
```
Tests exactly what users will see in production.

### Tip 4: Check Bundle Size
After `npm run build`, check:
```
dist/index.html  712.72 kB │ gzip: 203.16 kB
```
Under 250KB gzipped = excellent! ✅

---

## 🎯 Common Commands Reference

| Command | Purpose | When to Use |
|---------|---------|-------------|
| `npm install` | Install dependencies | First time, after git pull |
| `npm run dev` | Start dev server | Development |
| `npm run build` | Build for production | Before deployment |
| `npm run preview` | Preview production | Testing build |
| `vercel --prod` | Deploy to Vercel | Going live |

---

## 🆘 Still Having Issues?

### Check These First:

1. **Node.js version:** `node --version` (need v18+)
2. **npm version:** `npm --version` (need v9+)
3. **Port available:** Try `npm run dev -- --port 3000`
4. **Firewall:** Allow Node.js through firewall
5. **Antivirus:** Whitelist project folder

### Get Help:

1. Check **USER_GUIDE.md** - Troubleshooting section
2. Check **STREAMLIT_README.md** - If confused about Streamlit
3. Open an issue on GitHub
4. Check browser console (F12) for errors
5. Read terminal error messages carefully

---

## 🎉 Success!

If you see this in your browser:

```
🛡️ FairLens AI v2.0
AI-Powered Bias Detection & Mitigation
```

With a beautiful dark theme, animated particles, and modern UI...

**Congratulations! You're running FairLens AI!** 🚀

Now go detect and fix some bias! 💪

---

## 📞 Quick Links

- **5-minute guide:** QUICKSTART.md
- **Complete manual:** USER_GUIDE.md
- **All features:** FEATURES.md
- **Deploy guide:** DEPLOYMENT.md
- **Tech details:** ARCHITECTURE.md
- **Streamlit info:** STREAMLIT_README.md

---

**Happy bias hunting!** 🎯🛡️✨
