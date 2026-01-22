# Implementation & Deployment Guide

## Pre-Launch Checklist

### Content Updates Required

- [ ] **Update Download URL**
  - File: `pages/download/windows.js` (line ~26)
  - Replace `href="#"` with actual download URL
  - Example: `href="https://download.ventexai.com/ventex-setup.exe"`

- [ ] **Update SHA-256 Checksum**
  - File: `pages/download/windows.js` (line ~7)
  - Generate checksum from final installer
  - Use: `certutil -hashfile VentexAI-Setup.exe SHA256`

- [ ] **Update File Size**
  - File: `pages/download/windows.js` (line ~8)
  - Replace `850 MB` with actual size
  - Example: `1.2 GB`

- [ ] **Verify Export Directory Path**
  - Current: `C:\Users\Public\VentexAIExports`
  - Update if different in actual application
  - Locations: `pages/download/windows.js`, `pages/index.js`

### Optional Customizations

- [ ] **Brand Color** (if not using cyan)
  - File: `styles/globals.css`
  - Find: `.accent-cyan { color: #58a6ff; }`
  - Change hex value to brand color

- [ ] **Company Contact Info**
  - File: `components/Footer.jsx`
  - Add support email or contact page link if needed

- [ ] **Additional Pages**
  - Docs page, FAQ, system check tool (optional for future)

---

## Development Setup

### Prerequisites
- Node.js 16+ (recommend 18 LTS)
- npm 8+ or yarn

### Installation

```powershell
cd "g:\landing page"
npm install
```

Expected output: All packages installed successfully

### Development Server

```powershell
npm run dev
```

Output:
```
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

Visit `http://localhost:3000` in browser.

### Testing Pages

- Homepage: `http://localhost:3000`
- Download: `http://localhost:3000/download/windows`
- Privacy: `http://localhost:3000/privacy`

### Local Testing Checklist

- [ ] Links work and navigate correctly
- [ ] Download page button has correct URL
- [ ] All text appears correctly
- [ ] Dark theme displays properly
- [ ] Mobile responsive (test at 375px, 768px, 1920px)
- [ ] Forms or interactive elements work (if added)

---

## Production Build

### Build for Production

```powershell
npm run build
```

Expected output:
```
Route (pages)                              Size     First Load JS
┌ ○ /                                      ...
├ ○ /download/windows                      ...
└ ○ /privacy                               ...

exported successfully
```

### Start Production Server

```powershell
npm start
```

Server listens on `http://localhost:3000`

### Verify Production Build

- [ ] Homepage loads
- [ ] Download page accessible
- [ ] Links functional
- [ ] No console errors
- [ ] Page speed acceptable

---

## Deployment to Vercel (Recommended)

### 1. Install Vercel CLI

```powershell
npm install -g vercel
```

### 2. Deploy

```powershell
vercel
```

Follow prompts:
- Link to Vercel account (or create)
- Select project name
- Select framework (Next.js)
- Confirm deployment

### 3. Post-Deployment

- [ ] Visit your Vercel URL
- [ ] Test all pages
- [ ] Update download URL to production URL
- [ ] Test download functionality
- [ ] Share public URL

---

## Deployment to AWS Amplify

### 1. Create AWS Account (if needed)

### 2. Connect to GitHub

```powershell
# Initialize git repo
git init
git add .
git commit -m "Initial commit: Ventex AI website"
git branch -M main

# Push to GitHub (requires GitHub account)
# Then connect to AWS Amplify through console
```

### 3. Deploy via Amplify Console

- Create new Amplify app
- Connect GitHub repository
- Amplify auto-detects Next.js
- Deploy

---

## Self-Hosted Deployment (Node.js)

### 1. Build Locally

```powershell
npm run build
```

### 2. Copy to Server

Copy these directories to production server:
- `.next/`
- `node_modules/` (or reinstall)
- `package.json`
- `public/` (if using)

### 3. Start on Server

```bash
npm start
```

Server runs on port 3000 (configurable via PORT environment variable).

### 4. Reverse Proxy Setup (Example: Nginx)

```nginx
server {
    listen 80;
    server_name ventex-ai.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 5. SSL/HTTPS

Recommended: Use Cloudflare or Let's Encrypt for SSL.

---

## Docker Deployment

### 1. Create Dockerfile

Already provided in DELIVERY.md or create:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY .next .next
EXPOSE 3000
CMD ["npm", "start"]
```

### 2. Build Image

```powershell
docker build -t ventex-ai-website:latest .
```

### 3. Run Container

```powershell
docker run -p 3000:3000 ventex-ai-website:latest
```

### 4. Push to Registry (Optional)

```powershell
docker tag ventex-ai-website:latest your-registry/ventex-ai-website:latest
docker push your-registry/ventex-ai-website:latest
```

---

## SSL/HTTPS Setup

### For Vercel
Automatic SSL included (free)

### For Self-Hosted

#### Option 1: Cloudflare
1. Add domain to Cloudflare
2. Update nameservers
3. Cloudflare handles SSL automatically

#### Option 2: Let's Encrypt
```bash
# Using Certbot
sudo certbot certonly --standalone -d ventex-ai.com
# Certificate in /etc/letsencrypt/live/ventex-ai.com/
```

#### Option 3: AWS Certificate Manager
1. Request certificate in ACM console
2. Verify domain
3. Use with CloudFront

---

## Domain Setup

### DNS Configuration

Point your domain to:

**For Vercel:**
```
CNAME: cname.vercel-dns.com
```

**For Self-Hosted:**
```
A: your-server-ip
```

**For AWS Amplify:**
```
Check Amplify console for specific CNAME
```

---

## Post-Launch Monitoring

### 1. Setup Monitoring

- [ ] Monitor uptime (Pingdom, Uptime Robot, etc.)
- [ ] Setup error logging (Sentry, LogRocket)
- [ ] Monitor performance (Google Analytics, Vercel Analytics)

### 2. Analytics (Optional)

Add Google Analytics:
```jsx
// In pages/_app.js or _document.js
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

### 3. Regular Backups

If self-hosted:
- [ ] Daily backups of `.next` build
- [ ] Daily backups of `.env` (if using)

---

## Maintenance

### Monthly
- [ ] Check for Next.js updates: `npm outdated`
- [ ] Review analytics
- [ ] Check monitoring alerts

### Quarterly
- [ ] Update dependencies: `npm update`
- [ ] Security audit: `npm audit`
- [ ] Performance review
- [ ] Test all functionality

### Annually
- [ ] Major dependency upgrades
- [ ] Security assessment
- [ ] Content review
- [ ] Design refresh (if needed)

---

## Troubleshooting

### Port 3000 Already in Use

```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process (replace PID)
taskkill /PID PID_NUMBER /F

# Or use different port
set PORT=3001 && npm start
```

### Build Fails

```powershell
# Clear cache
rm -r .next
rm -r node_modules
npm install
npm run build
```

### Styling Not Applied

```powershell
# Rebuild Tailwind cache
npm run build
```

### Content Not Updating

- [ ] Did you rebuild? (`npm run build`)
- [ ] Did you commit changes? (if using git)
- [ ] Clear browser cache (Ctrl+Shift+Delete)

---

## Update Guide

### Adding a New Page

1. Create file: `pages/new-page.js`
2. Export React component as default
3. Use existing Header/Footer components
4. Add link in navigation if needed
5. Rebuild: `npm run build`

### Updating Content

1. Edit `.js` files in `pages/`
2. Edit `.jsx` files in `components/`
3. Rebuild: `npm run build`
4. Redeploy

### Updating Styling

1. Edit `tailwind.config.js` for theme changes
2. Edit `styles/globals.css` for global CSS
3. Rebuild: `npm run build`
4. Redeploy

---

## Support & Documentation

- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS Docs:** https://tailwindcss.com/docs
- **Vercel Deployment:** https://vercel.com/docs
- **Code comments:** Inline in all `.js` and `.jsx` files

---

## Final Checklist Before Launch

- [ ] Download URL verified and tested
- [ ] SHA-256 checksum correct
- [ ] File size accurate
- [ ] All links working
- [ ] Mobile responsive tested
- [ ] Content proofread
- [ ] SSL/HTTPS enabled
- [ ] Domain configured
- [ ] Monitoring setup
- [ ] Backup strategy in place
- [ ] Team trained on updates process

---

## Launch Day Workflow

1. **Morning:**
   - [ ] Final content review
   - [ ] Final link check
   - [ ] Monitor deployment

2. **Go Live:**
   - [ ] Deploy to production
   - [ ] Verify all pages accessible
   - [ ] Test download button
   - [ ] Monitor error logs

3. **Post-Launch:**
   - [ ] Share with team
   - [ ] Monitor analytics
   - [ ] Watch for errors
   - [ ] Prepare support responses

---

**Ready to launch. All systems go.**
