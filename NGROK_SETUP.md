# Ngrok Setup - Dialer Backend

## ✅ Status: ACTIVE

Your backend is now publicly accessible via ngrok!

## 🌐 Public URL

```
https://hyperangelical-echinodermatous-torie.ngrok-free.dev
```

## 📍 Webhook URLs for Twilio

Use these URLs in your Twilio Console to configure webhooks:

### SMS Webhook
```
https://hyperangelical-echinodermatous-torie.ngrok-free.dev/sms/receive
```

### Call Webhook
```
https://hyperangelical-echinodermatous-torie.ngrok-free.dev/call/receive
```

## 🔧 How to Configure in Twilio

1. **For SMS Webhooks:**
   - Go to [Twilio Console](https://console.twilio.com/)
   - Navigate to Phone Numbers → Manage → Active Numbers
   - Click on your Twilio phone number
   - Under "Messaging" section, set the webhook URL to:
     ```
     https://hyperangelical-echinodermatous-torie.ngrok-free.dev/sms/receive
     ```
   - Set HTTP method to: `POST`
   - Click "Save"

2. **For Call Webhooks:**
   - In the same phone number settings
   - Under "Voice & Fax" section, set the webhook URL to:
     ```
     https://hyperangelical-echinodermatous-torie.ngrok-free.dev/call/receive
     ```
   - Set HTTP method to: `POST`
   - Click "Save"

## 🧪 Test Your Endpoints

### Test SMS Send
```bash
curl -X POST https://hyperangelical-echinodermatous-torie.ngrok-free.dev/sms/send \
  -H "Content-Type: application/json" \
  -d '{
    "to": "+1234567890",
    "message": "Test message from ngrok!"
  }'
```

### Test Health Check
```bash
curl https://hyperangelical-echinodermatous-torie.ngrok-free.dev/health
```

## ⚠️ Important Notes

1. **Ngrok Free Tier:**
   - The URL changes every time you restart ngrok
   - You'll need to update Twilio webhooks if you restart ngrok
   - For production, consider ngrok paid plan or a static domain

2. **Ngrok Browser Warning:**
   - First-time visitors may see an ngrok warning page
   - This is normal for free tier
   - Twilio webhooks will work fine (they bypass the browser)

3. **Keep ngrok Running:**
   - Don't close the terminal where ngrok is running
   - If ngrok stops, your webhooks will stop working
   - Use `screen` or `tmux` to keep it running in background

## 🔍 Ngrok Dashboard

View requests and inspect traffic:
```
http://localhost:4040
```

## 🛑 To Stop

1. Stop ngrok: Find the process and kill it
   ```bash
   pkill ngrok
   ```

2. Stop server: Find the node process and kill it
   ```bash
   pkill -f "node.*src/index.js"
   ```

## 📝 Next Steps

1. ✅ Configure webhooks in Twilio Console using the URLs above
2. ✅ Test sending an SMS to your Twilio number
3. ✅ Test making a call to your Twilio number
4. ✅ Check ngrok dashboard (localhost:4040) to see incoming requests

---

**Last Updated:** When ngrok was started
**Ngrok URL:** `https://hyperangelical-echinodermatous-torie.ngrok-free.dev`

