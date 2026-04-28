# FairLens AI - Deployment Guide

## 🚀 Deployment Options

This guide covers multiple deployment strategies for FairLens AI, from local development to production hosting.

---

## 📋 Prerequisites

### Required Software
- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher (comes with Node.js)
- **Git**: For version control (optional)

### Verify Installation
```bash
node --version   # Should show v18.x or higher
npm --version    # Should show v9.x or higher
```

---

## 🏠 Local Development

### Step 1: Install Dependencies
```bash
# Navigate to project directory
cd fairlens-ai

# Install all dependencies
npm install
```

This will install:
- React 19.2
- TypeScript 5.9
- Tailwind CSS 4.1
- Recharts (visualization)
- PapaParse (CSV parsing)
- Lucide React (icons)
- Vite 7.2 (build tool)

### Step 2: Start Development Server
```bash
npm run dev
```

Expected output:
```
VITE v7.2.4  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 3: Access Application
Open your browser and navigate to:
```
http://localhost:5173
```

### Development Features
- **Hot Module Replacement (HMR)**: Instant updates on code changes
- **TypeScript Checking**: Real-time type error detection
- **Tailwind JIT**: Just-in-time CSS compilation
- **Fast Refresh**: Component state preservation on updates

---

## 🏗️ Production Build

### Step 1: Build for Production
```bash
npm run build
```

Expected output:
```
vite v7.2.4 building client environment for production...
transforming...
✓ 2400 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html  659.68 kB │ gzip: 195.19 kB
✓ built in 5.39s
```

### Step 2: Preview Production Build (Optional)
```bash
npm run preview
```

This starts a local server to test the production build:
```
http://localhost:4173
```

### Build Output
```
dist/
└── index.html  (659.68 kB, single-file application)
```

**Key Features:**
- ✅ All JavaScript inlined
- ✅ All CSS inlined
- ✅ All assets embedded
- ✅ No external dependencies
- ✅ Gzipped: 195.19 kB

---

## ☁️ Cloud Deployment

### Option 1: Vercel (Recommended)

**Advantages:**
- Free tier available
- Automatic HTTPS
- Global CDN
- One-click deployment
- GitHub integration

**Deployment Steps:**

#### Via Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

#### Via GitHub Integration
1. Push code to GitHub repository
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"

**Result:**
```
https://fairlens-ai.vercel.app
```

---

### Option 2: Netlify

**Advantages:**
- Free tier available
- Form handling
- Serverless functions
- Split testing
- Branch previews

**Deployment Steps:**

#### Via Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize site
netlify init

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

#### Via Drag & Drop
1. Build the project: `npm run build`
2. Visit [app.netlify.com](https://app.netlify.com)
3. Drag the `dist` folder to the upload area
4. Done!

#### Via GitHub Integration
1. Push code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect GitHub repository
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

**Result:**
```
https://fairlens-ai.netlify.app
```

---

### Option 3: GitHub Pages

**Advantages:**
- Free hosting
- GitHub integration
- Custom domain support
- Simple setup

**Deployment Steps:**

1. **Install gh-pages package:**
```bash
npm install --save-dev gh-pages
```

2. **Add deployment scripts to package.json:**
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. **Set base path in vite.config.ts:**
```typescript
export default defineConfig({
  base: '/fairlens-ai/',  // Replace with your repo name
  // ... rest of config
})
```

4. **Deploy:**
```bash
npm run deploy
```

5. **Configure GitHub Pages:**
   - Go to repository Settings
   - Navigate to Pages section
   - Source: Deploy from branch
   - Branch: `gh-pages` / `root`
   - Save

**Result:**
```
https://yourusername.github.io/fairlens-ai/
```

---

### Option 4: AWS S3 + CloudFront

**Advantages:**
- Enterprise-grade
- Global distribution
- Custom domain
- SSL/TLS support
- Cost-effective at scale

**Deployment Steps:**

1. **Build the project:**
```bash
npm run build
```

2. **Create S3 Bucket:**
```bash
aws s3 mb s3://fairlens-ai
```

3. **Enable static website hosting:**
```bash
aws s3 website s3://fairlens-ai --index-document index.html
```

4. **Upload files:**
```bash
aws s3 sync dist/ s3://fairlens-ai --acl public-read
```

5. **Create CloudFront Distribution:**
   - Origin: S3 bucket
   - Viewer Protocol Policy: Redirect HTTP to HTTPS
   - Default Root Object: index.html
   - Enable Gzip compression

6. **Configure DNS:**
   - Point domain to CloudFront distribution
   - Add SSL certificate via AWS Certificate Manager

**Result:**
```
https://fairlens.example.com
```

---

### Option 5: Docker Deployment

**Advantages:**
- Containerized
- Platform-agnostic
- Easy scaling
- Version control

**Dockerfile:**
```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**
```nginx
events {
    worker_connections 1024;
}

http {
    include mime.types;
    default_type application/octet-stream;

    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;

        location / {
            try_files $uri $uri/ /index.html;
        }

        gzip on;
        gzip_types text/css application/javascript;
    }
}
```

**Deployment:**
```bash
# Build image
docker build -t fairlens-ai .

# Run container
docker run -d -p 80:80 fairlens-ai

# Or push to registry and deploy to Kubernetes/ECS
docker tag fairlens-ai:latest your-registry/fairlens-ai:latest
docker push your-registry/fairlens-ai:latest
```

---

## 🔧 Environment Configuration

### Environment Variables

For production deployments with API integration, create `.env` file:

```bash
# API Configuration (future enhancement)
VITE_API_ENDPOINT=https://api.fairlens.ai
VITE_OPENAI_API_KEY=your_key_here
VITE_ANTHROPIC_API_KEY=your_key_here

# Feature Flags
VITE_ENABLE_AI_INSIGHTS=true
VITE_ENABLE_PDF_EXPORT=false

# Analytics (optional)
VITE_ANALYTICS_ID=your_analytics_id
```

**Note:** All variables must be prefixed with `VITE_` to be exposed to the client.

---

## 🌐 Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS:
   - Type: CNAME
   - Name: www
   - Value: cname.vercel-dns.com

### Netlify
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS:
   - Type: A
   - Name: @
   - Value: 75.2.60.5

### CloudFront
1. Request SSL certificate in AWS Certificate Manager
2. Add CNAME to CloudFront distribution
3. Update DNS:
   - Type: CNAME
   - Name: www
   - Value: d123456789.cloudfront.net

---

## 📊 Performance Optimization

### Production Checklist

- [x] Minification enabled (Vite default)
- [x] Gzip compression (server-side)
- [x] Asset inlining (single-file build)
- [x] Tree shaking (automatic)
- [x] Code splitting (disabled for single-file)
- [ ] CDN distribution
- [ ] Cache headers configuration
- [ ] Brotli compression (optional)

### Recommended Cache Headers

```nginx
# nginx configuration
location / {
    # HTML - no cache
    location ~* \.html$ {
        add_header Cache-Control "no-cache, must-revalidate";
    }
}
```

Since the build is a single HTML file, minimal caching is recommended for updates.

---

## 🔒 Security Hardening

### HTTP Headers

Add these headers in your server configuration:

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';" always;
```

### HTTPS Configuration

**Vercel/Netlify:** Automatic HTTPS enabled

**Custom Server:**
```bash
# Using Let's Encrypt with Certbot
sudo certbot --nginx -d fairlens.example.com
```

---

## 📈 Monitoring & Analytics

### Google Analytics Integration

1. **Install gtag:**
```bash
npm install --save-dev @types/gtag.js
```

2. **Add to index.html:**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Uptime Monitoring

Recommended services:
- **UptimeRobot** (free): 5-minute checks
- **Pingdom** (paid): Advanced monitoring
- **AWS CloudWatch** (AWS users): Built-in metrics

---

## 🐛 Troubleshooting

### Build Errors

**Error:** `Cannot find module`
```bash
# Solution: Clean install
rm -rf node_modules package-lock.json
npm install
```

**Error:** TypeScript errors
```bash
# Solution: Check tsconfig.json and fix type issues
npm run build --force
```

### Deployment Issues

**Blank page after deployment:**
- Check base path in vite.config.ts
- Verify all assets are loaded (check browser console)
- Ensure MIME types are configured correctly

**404 on refresh:**
- Configure server to serve index.html for all routes
- Add redirect rules (see framework-specific docs)

### Performance Issues

**Slow initial load:**
- Enable Brotli compression
- Use CDN for static assets
- Implement service worker caching

---

## 🔄 Continuous Deployment

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## ✅ Deployment Checklist

Before going to production:

- [ ] Run `npm run build` successfully
- [ ] Test production build with `npm run preview`
- [ ] Verify all features work in production mode
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices (iOS, Android)
- [ ] Configure custom domain (if applicable)
- [ ] Enable HTTPS
- [ ] Add security headers
- [ ] Set up monitoring/analytics
- [ ] Configure backup/disaster recovery
- [ ] Document deployment process
- [ ] Train team on updates/maintenance

---

## 📞 Support

For deployment issues:
1. Check the troubleshooting section above
2. Review platform-specific documentation
3. Open an issue on GitHub
4. Contact the development team

---

**Congratulations!** 🎉 Your FairLens AI application is now deployed and ready to detect and mitigate bias in real-world datasets.
