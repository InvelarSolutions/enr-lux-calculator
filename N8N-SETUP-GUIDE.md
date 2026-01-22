# n8n Email Automation Setup Guide

## Overview
This guide shows you how to set up automated email sending when users complete the calculator using n8n and Outlook.

## Prerequisites
- n8n account (cloud or self-hosted)
- Outlook/Office 365 email account
- Calculator deployed and accessible

---

## Step 1: Create n8n Workflow

### 1.1 Login to n8n
Go to your n8n instance and create a new workflow.

### 1.2 Add Webhook Trigger Node

1. Click **"Add node"**
2. Search for **"Webhook"**
3. Select **"Webhook"**
4. Configure:
   - **HTTP Method**: `POST`
   - **Path**: `calculator-submission` (or your choice)
   - **Response Mode**: `On Received`
   - **Response Code**: `200`

5. **Copy the Webhook URL** - You'll need this later!
   - It will look like: `https://your-n8n-instance.com/webhook/calculator-submission`

### 1.3 Test the Webhook
Click **"Listen for Test Event"** - we'll send data shortly.

---

## Step 2: Add Data Processing (Optional but Recommended)

### 2.1 Add Function Node
1. Click **"+"** after Webhook node
2. Search for **"Code"** or **"Function"**
3. Add this code to format the data:

```javascript
// Format currency for email
function formatCurrency(amount) {
  return new Intl.NumberFormat('fr-LU', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

// Get data from webhook
const data = $input.item.json;

// Prepare email data
return {
  // Contact info
  firstName: data.firstName,
  lastName: data.lastName,
  fullName: `${data.firstName} ${data.lastName}`,
  email: data.email,
  phone: data.phone,
  language: data.language || 'fr',

  // Results formatted for email
  totalSubsidy: formatCurrency(data.results.totalSubsidy),
  annualSavings: formatCurrency(data.results.annualSavings),
  prefinancing: formatCurrency(data.results.prefinancing),
  savingsPercentage: data.results.savingsPercentage,

  // Products selected
  hasSolar: data.products.solar,
  hasHeatPump: data.products.heatPump,
  hasInsulation: data.products.exteriorInsulation || data.products.interiorInsulation,

  // Date
  submittedDate: new Date(data.submittedAt).toLocaleDateString('fr-FR')
};
```

---

## Step 3: Add Outlook Email Node

### 3.1 Add Microsoft Outlook Node
1. Click **"+"** after Function node
2. Search for **"Microsoft Outlook"**
3. Select **"Microsoft Outlook"**

### 3.2 Configure Outlook Connection
1. Click **"Create New Credential"**
2. Choose authentication method:
   - **OAuth2** (Recommended for Office 365)
   - Or **Username/Password** for basic auth
3. Follow prompts to connect your Outlook account

### 3.3 Configure Email Settings
**Operation**: `Send Message`

**To**: `{{ $json.email }}`

**Subject**: Choose based on language (see templates below)

**Message (HTML)**:
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8fafc; padding: 30px; }
        .result-box { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; border-left: 4px solid #2563eb; }
        .highlight { font-size: 2rem; color: #2563eb; font-weight: bold; }
        .cta-button { display: inline-block; background: #2563eb; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; margin-top: 20px; }
        .footer { text-align: center; padding: 20px; color: #64748b; font-size: 0.9rem; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Vos Résultats d'Économies d'Énergie</h1>
            <p>mesaideenergie.info</p>
        </div>

        <div class="content">
            <p>Bonjour {{ $json.fullName }},</p>

            <p>Merci d'avoir utilisé notre calculateur ! Voici vos résultats personnalisés :</p>

            <div class="result-box">
                <h2>💰 Total des Subventions</h2>
                <div class="highlight">{{ $json.totalSubsidy }}</div>
                <p>Subventions totales disponibles pour votre projet</p>
            </div>

            <div class="result-box">
                <h2>💵 Économies Annuelles</h2>
                <div class="highlight">{{ $json.annualSavings }}/an</div>
                <p>Économies estimées sur vos factures d'énergie ({{ $json.savingsPercentage }}%)</p>
            </div>

            {{ if $json.prefinancing > 0 }}
            <div class="result-box">
                <h2>🎉 Préfinancement Disponible</h2>
                <div class="highlight">{{ $json.prefinancing }}</div>
                <p><strong>Pas besoin d'avancer les fonds !</strong> Cette somme sera déduite directement de votre facture.</p>
            </div>
            {{ /if }}

            <div class="result-box">
                <h2>⏰ Offre Limitée - 7 Jours</h2>
                <ul>
                    <li>✓ Audit énergétique à domicile OFFERT (€300 valeur)</li>
                    <li>✓ Devis détaillé sans engagement</li>
                    <li>✓ Accompagnement complet pour vos subventions</li>
                    <li>✓ Liste des installateurs agréés</li>
                </ul>
                <a href="https://mesaideenergie.info/home.html" class="cta-button">Réserver Mon Audit Gratuit</a>
            </div>

            <p>Nos experts sont à votre disposition pour répondre à toutes vos questions.</p>

            <p>Cordialement,<br>
            L'équipe mesaideenergie.info</p>
        </div>

        <div class="footer">
            <p>mesaideenergie.info | Luxembourg<br>
            contact@mesaideenergie.info</p>
        </div>
    </div>
</body>
</html>
```

---

## Step 4: Update Calculator with Webhook URL

### 4.1 Get Your n8n Webhook URL
From Step 1.2, copy your webhook URL.

### 4.2 Update calculator.js
Open `/calculator.js` and find this line (around line 638):

```javascript
const N8N_WEBHOOK_URL = 'YOUR_N8N_WEBHOOK_URL_HERE';
```

Replace with your actual webhook URL:

```javascript
const N8N_WEBHOOK_URL = 'https://your-n8n-instance.com/webhook/calculator-submission';
```

---

## Step 5: Test the Integration

### 5.1 Activate n8n Workflow
1. In n8n, click **"Activate"** toggle in top-right
2. Workflow should turn green/active

### 5.2 Test with Calculator
1. Go to your calculator
2. Fill out the form completely
3. Submit the form
4. Check:
   - n8n workflow execution log
   - Outlook sent items
   - Recipient's email inbox

### 5.3 Verify Data Received
In n8n executions:
- Click on the execution
- Check Webhook node - should show received data
- Check Email node - should show "Success"

---

## Step 6: Email Templates for Multiple Languages

### French Email Subject:
```
✅ Vos économies d'énergie: {{ $json.totalSubsidy }} de subventions disponibles
```

### English Email Subject:
```
✅ Your energy savings: {{ $json.totalSubsidy }} in subsidies available
```

### Luxembourgish Email Subject:
```
✅ Är Energiespuerungen: {{ $json.totalSubsidy }} Subventioune verfügbar
```

### Portuguese Email Subject:
```
✅ Suas economias de energia: {{ $json.totalSubsidy }} em subsídios disponíveis
```

**To use language-specific emails:**
Add an **IF node** before Outlook node:
- Condition: `{{ $json.language }}` equals `fr`
- Then send French email
- Repeat for other languages

---

## Troubleshooting

### Webhook Not Receiving Data
1. Check browser console for errors
2. Verify webhook URL is correctly set in calculator.js
3. Check CORS settings in n8n (if cloud hosted)
4. Test webhook manually with Postman

### Email Not Sending
1. Verify Outlook credentials in n8n
2. Check Outlook account permissions
3. Look for errors in n8n execution log
4. Verify email address format is valid

### Data Missing in Email
1. Check Function node output
2. Verify variable names match
3. Use `{{ $json }}` to see all available data

---

## Advanced: Add Google Sheets Logging

### Add Google Sheets Node
1. After Webhook node, add **Google Sheets** node
2. Operation: **Append Row**
3. Map fields:
   - Column A: `{{ $json.submittedAt }}`
   - Column B: `{{ $json.fullName }}`
   - Column C: `{{ $json.email }}`
   - Column D: `{{ $json.phone }}`
   - Column E: `{{ $json.results.totalSubsidy }}`
   - Column F: `{{ $json.results.annualSavings }}`

This creates a lead database automatically!

---

## Data Structure Reference

The webhook receives this JSON structure:

```json
{
  "firstName": "Jean",
  "lastName": "Dupont",
  "email": "jean@example.com",
  "phone": "+352123456",
  "contactMethod": ["email", "phone"],
  "postalCode": "L-1234",
  "products": {
    "solar": true,
    "heatPump": true,
    "exteriorInsulation": false,
    "interiorInsulation": false
  },
  "solar": {
    "systemSize": 10,
    "hasBattery": true
  },
  "results": {
    "totalSubsidy": 25000,
    "totalStateSubsidy": 20000,
    "totalMunicipalBonus": 5000,
    "topupSocial": 0,
    "prefinancing": 12250,
    "annualSavings": 2500,
    "savingsPercentage": 55,
    "currentEnergyCost": 4500,
    "newEnergyCost": 2000
  },
  "detailedResults": { ... },
  "submittedAt": "2026-01-22T10:30:00.000Z",
  "language": "fr"
}
```

---

## Security Considerations

1. **Webhook URL**: Keep it secret, don't expose publicly
2. **Rate Limiting**: Enable in n8n to prevent abuse
3. **Email Validation**: Add validation node to verify email format
4. **Spam Protection**: Consider adding CAPTCHA to calculator form

---

## Next Steps

1. ✅ Set up basic email automation
2. 📊 Add Google Sheets logging
3. 📱 Set up SMS notifications (Twilio)
4. 🔔 Add Slack notifications for new leads
5. 📧 Create follow-up email sequences
6. 🎯 Integrate with CRM

---

## Support

For questions about:
- **n8n setup**: Check n8n documentation
- **Calculator code**: Review calculator.js comments
- **Email templates**: Modify HTML in Outlook node

Good luck with your automation! 🚀
