# How to Add ENR LUX Calculator to Wix

## ✅ File Ready: `wix-embed-code.html`

This file contains EVERYTHING - all HTML, CSS, and JavaScript in one file.

---

## 🎯 Method 1: Custom HTML Element (Easiest)

### Step 1: Open Wix Editor
1. Go to your Wix site editor
2. Click the **"+"** button (Add Elements)

### Step 2: Add HTML Embed
1. Click **"Embed Code"**
2. Select **"Custom embeds"** or **"HTML iframe"**
3. Choose **"Code"** option

### Step 3: Paste the Code
1. Open the file: `wix-embed-code.html`
2. Press **Cmd+A** (select all)
3. Press **Cmd+C** (copy)
4. Go back to Wix
5. Paste the code into the HTML embed box
6. Set height to at least **1000px**

### Step 4: Style the Container
1. In Wix, select the HTML element
2. Set width to **100%** or full page width
3. Set height to **1000px** or more
4. Remove any padding if needed

### Step 5: Publish
1. Click **"Publish"** in top right
2. View your live site!

---

## 🎯 Method 2: Full Page (Recommended)

### Step 1: Create New Page
1. In Wix Editor, click **"Pages"** on the left
2. Click **"+ Add Page"**
3. Name it: **"Calculateur"** or **"Calculator"**

### Step 2: Use Blank Template
1. Choose **"Blank Page"** template
2. This gives you a clean canvas

### Step 3: Add Custom Code
1. Click **"Add Elements" (+)**
2. **"Embed Code"** → **"Custom embeds"**
3. Paste your code from `wix-embed-code.html`

### Step 4: Make it Full Screen
1. Drag the HTML element to cover the entire page
2. Set width: **100%**
3. Set height: **1200px** (adjust as needed)
4. Set top margin: **0**

### Step 5: Remove Header/Footer (Optional)
1. Click on the page in **"Pages"** menu
2. Click the **"..."** (three dots)
3. Select **"Settings"**
4. Under **"Layout"**, you can hide header/footer

### Step 6: Publish
1. Click **"Publish"**
2. Your calculator page is live!

---

## 🎯 Method 3: Wix Developer Mode (Advanced)

If you're using **Wix Corvid** (Developer Mode):

### Step 1: Enable Velo
1. Go to **"Dev Mode"** or **"Velo"** at top of editor
2. Click **"Turn on Dev Mode"**

### Step 2: Add Page Code
1. Create a new page file in **"Pages"** folder
2. Name it: `calculator.js`

### Step 3: Use Custom Element
1. Add a **Custom Element** to your page
2. Set the element ID to: `calculatorContainer`

### Step 4: Load the Calculator
In your page code:

```javascript
import wixWindow from 'wix-window';

$w.onReady(function () {
    // Load calculator HTML
    const iframe = $w('#calculatorContainer');
    iframe.src = 'https://your-netlify-url.netlify.app';
});
```

---

## 📱 Mobile Optimization

The calculator is fully responsive, but in Wix:

1. Click the **mobile icon** at top to enter mobile editor
2. Adjust the HTML element height if needed (usually **1200-1500px** for mobile)
3. Make sure it spans full width

---

## 🎨 Customization in Wix

### Change Colors
If you want to match your Wix site colors, edit the CSS in `wix-embed-code.html`:

Find these lines near the top:
```css
--primary-blue: #2563eb;
--accent-cyan: #06b6d4;
--bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Change to your brand colors.

### Adjust Sizing
To make the calculator fit better in Wix:
- Increase/decrease the HTML element height
- Adjust padding if there's too much white space
- Can set max-width in the CSS if needed

---

## ⚠️ Important Notes

1. **Height Setting**: Make sure to set enough height (1000-1200px) or questions will be cut off
2. **Width**: Set to 100% for best responsive behavior
3. **Updates**: If you update the calculator, just copy the new code and paste it again
4. **Mobile**: Test on mobile view in Wix editor before publishing

---

## 🆘 Troubleshooting

**Calculator not showing:**
- Check that code was pasted correctly
- Make sure HTML element height is at least 1000px
- Try refreshing the Wix editor

**Layout looks broken:**
- Increase the HTML element height
- Make sure width is set to 100%
- Check that no Wix styles are conflicting

**Questions cut off:**
- Increase height to 1200px or 1500px
- Remove any Wix container padding/margins

**Mobile looks weird:**
- Switch to mobile editor
- Adjust height for mobile specifically
- Make sure element is full width

---

## 🎉 You're Done!

The calculator should now be working on your Wix site. Users can:
- Answer all 18 questions
- See their personalized results
- Get subsidy calculations
- See potential savings

---

## 📞 Need Help?

If you need to make changes to the calculator:
1. Edit the original files in: `/Users/fudodabido/Desktop/_Business/Invelar Solutions/ENR-LUX-Calculator/`
2. Re-run the script to regenerate `wix-embed-code.html`
3. Copy and paste the new code into Wix

The file location is:
**`/Users/fudodabido/Desktop/_Business/Invelar Solutions/ENR-LUX-Calculator/wix-embed-code.html`**
