# Manual Server Deployment

## Option A — Standard Node.js deployment (recommended when you will customize the site)

### 1. Server requirements

- Node.js 20.9 or newer
- npm
- A reverse proxy such as Nginx is recommended for public production hosting

### 2. Upload the source project

Upload all project files except `node_modules` and `.next`.

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your domain, email, Calendly URL, and lead webhook.

### 4. Install and build

```bash
npm ci
npm run typecheck
npm run build
```

### 5. Start

```bash
npm run start
```

The default port is 3000.

### 6. PM2 (optional)

```bash
npm install -g pm2
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

## Option B — Prebuilt standalone ZIP

The provided standalone ZIP includes the traced production server dependencies.

1. Upload and extract the ZIP.
2. Set runtime server variables such as `CONTACT_WEBHOOK_URL` in your process manager or shell.
3. Start:

```bash
PORT=3000 HOSTNAME=0.0.0.0 node server.js
```

Note: `NEXT_PUBLIC_*` variables are embedded during build. To change the public contact email or Calendly URL, use the source project, update `.env.local`, and rebuild.

## Nginx

Use the included `nginx-sayenx.conf.example` as a starting point. Replace the domain and SSL paths for your server.

After enabling the config:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

## Updating the website later

```bash
git pull
npm ci
npm run typecheck
npm run build
pm2 restart sayenx
```
