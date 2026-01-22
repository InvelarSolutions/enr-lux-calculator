# ENR LUX Energy Savings Calculator

A web-based calculator to help Luxembourg homeowners estimate their potential energy savings and government subsidies for renewable energy installations.

## Features

- Calculate savings for:
  - Photovoltaic solar panels
  - Battery storage systems
  - Heat pumps (air-water, geothermal)
  - Exterior insulation
  - Interior insulation

- Accurate subsidy calculations based on Luxembourg's Klimabonus 2026 program
- Municipal bonus calculations (Luxembourg City, Differdange, Esch-sur-Alzette, etc.)
- Topup Social eligibility check for double subsidies
- Pre-financing information (up to €12,250 for solar installations)
- Professional email results template

## How to Run Locally

### Option 1: Simple File Open
1. Navigate to the project folder
2. Double-click `index.html` to open in your default browser

### Option 2: Local Server (Recommended)
```bash
# Navigate to project directory
cd "/Users/fudodabido/Desktop/_Business/Invelar Solutions/ENR-LUX-Calculator"

# Start local server (Python 3)
python3 -m http.server 8000

# Or use Node.js
npx http-server -p 8000
```

Then open your browser to: `http://localhost:8000`

## Project Structure

```
ENR-LUX-Calculator/
├── index.html              # Main calculator interface
├── styles.css              # All styling
├── calculator.js           # Form logic and flow control
├── subsidies.js            # Subsidy calculation engine
├── email-template.html     # Email results template
├── README.md               # This file
└── data/
    └── communes.json       # Municipal subsidy rates by postal code
```

## How to Make Changes

### Update Subsidy Rates
Edit `subsidies.js` - all calculation constants are at the top of the file:
- `PV_SUBSIDY_RATE`: Photovoltaic subsidy per kWp
- `HEAT_PUMP_BASE`: Base heat pump subsidies
- `INSULATION_RATES`: Insulation rates by material type

### Add New Communes
Edit `data/communes.json` - add new postal code entries:
```json
{
  "L-XXXX": {
    "name": "Commune Name",
    "bonus_rate": 0.50,
    "bonus_cap": 5000
  }
}
```

### Modify Questions
Edit `index.html` - each question is in its own section with class `question-section`

### Change Styling
Edit `styles.css` - all colors, fonts, and layouts are defined here

## Testing Scenarios

### Test Case 1: Full Installation (Luxembourg City)
- Owner: Yes
- Building age: >10 years
- Selections: Solar (10 kWp) + Battery + Heat pump + Exterior insulation
- Current heating: Gas boiler, >10 years old
- Energy costs: €4,500/year
- Postal code: L-1234

**Expected Result**: ~€45,000 in subsidies, ~€3,500/year savings

### Test Case 2: Solar Only
- Owner: Yes
- Building age: >10 years
- Selection: Solar panels only (8 kWp)
- Energy costs: €2,000/year
- Postal code: L-9999 (no municipal bonus)

**Expected Result**: ~€10,000 in subsidies, ~€900/year savings

## Official Subsidy Sources

- [Klimabonus Official Site](https://www.klimabonus.lu)
- [Klima-Agence Simulator](https://aides.klima-agence.lu)
- [Government Information](https://guichet.public.lu)
- Advisory Hotline: +352 8002 11 90

## Version

v1.0 - January 2026

## License

Proprietary - Invelar Solutions / ENR LUX
