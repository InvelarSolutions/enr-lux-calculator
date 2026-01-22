# n8n Workflow Import Instructions

## Quick Start - Import in 5 Minutes

### Step 1: Import the Workflow

1. **Login to n8n**
   - Go to your n8n instance

2. **Import Workflow**
   - Click **"+" (Add Workflow)** in top-right
   - Click **"Import from File"**
   - Select: `n8n-workflow-email-automation.json`
   - Click **"Import"**

✅ The workflow will appear with 4 nodes already connected!

---

### Step 2: Configure Outlook Connection

1. **Click on** the **"Send Email via Outlook"** node
2. Click **"Create New Credential"**
3. Choose your authentication method:
   - **OAuth2** (Recommended for Office 365/Outlook.com)
   - **Username/Password** (For older accounts)

#### For OAuth2:
1. Click **"Connect my account"**
2. Sign in with your Outlook/Office 365 account
3. Grant permissions
4. Click **"Save"**

✅ Outlook is now connected!

---

### Step 3: Get Your Webhook URL

1. **Click on** the **"Webhook - Calculator Form"** node
2. Look for **"Production URL"** or **"Webhook URL"**
3. **Copy the entire URL**
   - Example: `https://your-n8n.app.n8n.cloud/webhook/calculator-submission`

✅ This is the URL you'll add to your calculator!

---

### Step 4: Update Calculator with Webhook URL

1. **Open** `/calculator.js` in your code editor
2. **Find line 638** (or search for `N8N_WEBHOOK_URL`)
3. **Replace** this:
   ```javascript
   const N8N_WEBHOOK_URL = 'YOUR_N8N_WEBHOOK_URL_HERE';
   ```

   With your actual URL:
   ```javascript
   const N8N_WEBHOOK_URL = 'https://your-n8n.app.n8n.cloud/webhook/calculator-submission';
   ```

4. **Save the file**

✅ Calculator is now connected to n8n!

---

### Step 5: Activate the Workflow

1. In n8n, click the **toggle switch** in top-right (should turn green)
2. Workflow status should show: **"Active"**

✅ Automation is live!

---

### Step 6: Test It!

1. **Go to your calculator** (http://localhost:8080/home.html)
2. **Fill out the complete form**
3. **Submit**

**Check:**
- ✅ n8n Executions tab - Should show successful run
- ✅ Outlook Sent Items - Email should be there
- ✅ Your email inbox - You should receive the email

---

## What This Workflow Does

### Node 1: Webhook
- Receives form data from calculator
- Listens for POST requests
- Path: `/calculator-submission`

### Node 2: Format Data for Email
- Formats currency values
- Translates email based on language (FR/EN/LB/PT)
- Prepares all data for email template

### Node 3: Send Email via Outlook
- Sends professional HTML email
- Includes:
  - Personalized greeting
  - Total subsidies
  - Annual savings
  - Pre-financing info
  - Call-to-action button
  - Translated content

### Node 4: Google Sheets Logger (Optional - Disabled)
- Logs all leads to Google Sheets
- Creates a lead database
- Enable if you want tracking

---

## Email Languages Supported

The workflow automatically detects language and sends email in:
- 🇫🇷 **French** (Français)
- 🇬🇧 **English**
- 🇱🇺 **Luxembourgish** (Lëtzebuergesch)
- 🇵🇹 **Portuguese** (Português)

Language is detected from the calculator form submission.

---

## Optional: Enable Google Sheets Logging

### Create Google Sheet
1. Go to Google Sheets
2. Create new sheet named "Calculator Leads"
3. Add these column headers in Row 1:
   ```
   Date | Time | Name | Email | Phone | Postal Code | Total Subsidy | Annual Savings | Pre-financing | Savings % | Has Solar | Has Heat Pump | Has Insulation | Language
   ```

### Connect to n8n
1. In n8n workflow, click **"Log to Google Sheets"** node
2. Click **"Create New Credential"**
3. Connect your Google account
4. Select your spreadsheet
5. Select "Sheet1" (or your sheet name)
6. **Enable the node** (remove disabled state)
7. **Save workflow**

✅ Now all leads will be logged to Google Sheets automatically!

---

## Troubleshooting

### ❌ Webhook not receiving data
**Solution:**
- Check browser console for errors
- Verify webhook URL is exactly the same in calculator.js
- Make sure workflow is **Active** (green toggle)
- Test webhook manually in n8n

### ❌ Email not sending
**Solution:**
- Verify Outlook credentials are connected
- Check Outlook account permissions
- Look at n8n execution log for errors
- Make sure email address in form is valid

### ❌ Wrong language in email
**Solution:**
- Check calculator language switcher is working
- Verify `window.i18n.getCurrentLanguage()` returns correct value
- Default language is French if not detected

### ❌ Missing data in email
**Solution:**
- Check "Format Data for Email" node output
- Verify all fields are being sent from calculator
- Look at webhook received data in n8n executions

---

## Customization Options

### Change Email Subject
Edit the **"Format Data for Email"** node, find:
```javascript
const translations = {
  fr: {
    subject: `✅ Vos économies d'énergie: ${formatCurrency(data.results.totalSubsidy)} de subventions disponibles`,
```

### Modify Email Template
Edit the **"Send Email via Outlook"** node, modify the HTML in `bodyContent`.

### Add More Languages
Edit the **"Format Data for Email"** node, add new language to `translations` object.

### Change Webhook Path
Edit the **"Webhook - Calculator Form"** node, change the `path` parameter.
**Remember:** Update calculator.js with new URL!

---

## Data Structure Received

The webhook receives this JSON:
```json
{
  "firstName": "Jean",
  "lastName": "Dupont",
  "email": "jean@example.com",
  "phone": "+352123456",
  "postalCode": "L-1234",
  "products": {
    "solar": true,
    "heatPump": true,
    "exteriorInsulation": false,
    "interiorInsulation": false
  },
  "results": {
    "totalSubsidy": 25000,
    "annualSavings": 2500,
    "prefinancing": 12250,
    "savingsPercentage": 55
  },
  "language": "fr",
  "submittedAt": "2026-01-22T10:30:00.000Z"
}
```

---

## Security Tips

1. **Keep webhook URL private** - Don't share publicly
2. **Enable rate limiting** in n8n settings
3. **Add webhook authentication** if needed (n8n supports header auth)
4. **Monitor executions** - Check for unusual activity
5. **Validate email addresses** before sending

---

## Next Steps

### Add More Automation:
1. **SMS Notifications** - Add Twilio node to send SMS
2. **Slack Alerts** - Get notified of new leads in Slack
3. **CRM Integration** - Connect to HubSpot, Salesforce, etc.
4. **Follow-up Emails** - Create email sequences
5. **WhatsApp Messages** - Send via WhatsApp Business API

### Analytics:
- Enable Google Sheets logging
- Create dashboard from sheet data
- Track conversion rates
- Monitor subsidy amounts

---

## Support

**Workflow works but need help?**
- Check n8n documentation: https://docs.n8n.io
- n8n community forum: https://community.n8n.io

**Calculator issues?**
- Check browser console for errors
- Verify webhook URL is correct
- Test form submission step by step

---

## Summary Checklist

Before going live, verify:

- [ ] Workflow imported successfully
- [ ] Outlook account connected
- [ ] Webhook URL copied
- [ ] Calculator.js updated with webhook URL
- [ ] Workflow activated (green toggle)
- [ ] Test email sent successfully
- [ ] Email received in inbox
- [ ] Email looks correct (formatting, language)
- [ ] All links work (CTA button)
- [ ] (Optional) Google Sheets logging enabled

🚀 **You're ready to collect leads!**
