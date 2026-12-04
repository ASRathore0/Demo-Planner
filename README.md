# Lucknow Wedding Planner

Luxury wedding planning & event production website for **Lucknow Wedding Planner** (`@lucknow_weddingplanner`).

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 + Framer Motion + React Router

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run lint
npm run build
```

## Deploying from GitHub to Hostinger

### Option 1: Hostinger Web Hosting (`public_html`) via GitHub Actions (Recommended for Shared/Cloud Hosting)
Standard Hostinger Apache hosting serves static files from `public_html/` and does not run `npm run build` automatically during hPanel Git pulls. This repository includes `.github/workflows/deploy-hostinger.yml` and `public/.htaccess` (automatically copied into `dist/.htaccess` for React Router SPA routes).

1. In Hostinger **hPanel -> Files -> FTP Accounts**, copy your **FTP IP/Hostname**, **FTP Username**, and **FTP Password**.
2. In your GitHub repository **Settings -> Secrets and variables -> Actions**:
   - Under **Secrets**, add:
     - `HOSTINGER_FTP_SERVER` (e.g., `ftp.yourdomain.com` or server IP)
     - `HOSTINGER_FTP_USERNAME`
     - `HOSTINGER_FTP_PASSWORD`
   - Under **Variables**, add:
     - `HOSTINGER_FTP_ENABLED` = `true`
3. Push to `main` (or trigger **Build and Deploy to Hostinger** manually in the **Actions** tab). GitHub builds `dist/` and uploads it straight to `/public_html/`.

### Option 2: Hostinger Cloud / Node.js App Deployment
If connecting directly via Hostinger's **Websites -> Add Website -> Node.js / Static Site (GitHub)** builder:
- **Framework / Build Command**: `npm run build`
- **Output / Publish Directory**: `dist`
- **Node Version**: `20+`
