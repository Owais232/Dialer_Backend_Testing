# Commands to Start Backend with Ngrok

## Quick Start (Two Terminal Windows)

### Terminal 1: Start Backend Server
```bash
cd "/Users/owaisbhatti/Desktop/Projects/Dialer Backend"
npm run dev
```

### Terminal 2: Start Ngrok
```bash
ngrok http 3000
```

---

## Alternative: Run Both in Background (Single Terminal)

### Start Backend in Background
```bash
cd "/Users/owaisbhatti/Desktop/Projects/Dialer Backend"
npm run dev &
```

### Start Ngrok in Background
```bash
ngrok http 3000 &
```

---

## Check Status

### Check if Backend is Running
```bash
curl http://localhost:3000/health
```

### Get Ngrok Public URL
```bash
curl http://localhost:4040/api/tunnels | grep -o '"public_url":"[^"]*"' | head -1
```

Or visit: `http://localhost:4040` in your browser

---

## Stop Everything

### Stop Backend
```bash
pkill -f "node.*src/index.js"
# or
pkill -f "nodemon"
```

### Stop Ngrok
```bash
pkill ngrok
```

---

## One-Liner to Start Both (Background)

```bash
cd "/Users/owaisbhatti/Desktop/Projects/Dialer Backend" && npm run dev & ngrok http 3000 &
```

---

## Recommended: Use Two Separate Terminals

**Terminal 1:**
```bash
cd "/Users/owaisbhatti/Desktop/Projects/Dialer Backend"
npm run dev
```

**Terminal 2:**
```bash
ngrok http 3000
```

This way you can see logs from both processes clearly.

