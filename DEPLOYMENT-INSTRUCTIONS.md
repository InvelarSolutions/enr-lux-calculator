# ENR LUX Calculator - Wix Deployment Guide

## Step 1: Deploy to Netlify (1 minute)

1. Go to: https://app.netlify.com/drop
2. Drag the entire `ENR-LUX-Calculator` folder into the browser
3. Wait 30 seconds
4. Copy your URL (looks like: `https://spectacular-macaron-a1b2c3.netlify.app`)

## Step 2: Embed in Wix

### Option A: Using HTML Embed Element

1. Open your Wix Editor
2. Click **"Add Elements" (+)** on the left
3. Click **"Embed Code"** → **"HTML iframe"**
4. Click **"Enter Code"**
5. Paste this:

```html
<iframe 
  src="https://YOUR-NETLIFY-URL.netlify.app" 
  width="100%" 
  height="900" 
  frameborder="0"
  style="border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
</iframe>
```

6. Replace `YOUR-NETLIFY-URL` with your actual Netlify URL
7. Drag to resize the iframe on your page
8. **Publish** your Wix site

### Option B: Full Page Embed (Recommended)

1. In Wix Editor, add a **new page**
2. Name it "Calculateur" or "Calculator"
3. Add the HTML iframe element (same as above)
4. Make the iframe **full height** of the page
5. Remove Wix header/footer on that page for clean look

## Step 3: Custom Domain (Optional)

If you want the calculator at: `calculator.yourdomain.com`

**In Netlify:**
1. Go to Site Settings → Domain Management
2. Add custom domain: `calculator.yourdomain.com`
3. Copy the DNS records

**In Wix:**
1. Go to Domains → Manage DNS
2. Add CNAME record:
   - Name: `calculator`
   - Value: `your-site.netlify.app`

## Step 4: Update Calculator

Whenever you make changes:
1. Just re-drag the folder to Netlify
2. It auto-updates at the same URL
3. Your Wix site automatically shows the new version

## Troubleshooting

**Calculator not showing in Wix:**
- Make sure iframe `src` URL is correct
- Check height is at least 800px
- Publish your Wix site

**Need to update calculator:**
- Make changes locally
- Re-upload to Netlify (drag & drop)
- Wix automatically gets updates

**Want different styling:**
- Calculator is responsive and adapts to any width
- Can be embedded in any Wix page
