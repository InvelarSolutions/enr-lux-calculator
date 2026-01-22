/**
 * ENR LUX Subsidy Calculation Engine
 * Based on Luxembourg Klimabonus 2026 program
 */

// ============================================================================
// CONSTANTS - Official 2026 Rates
// ============================================================================

// Photovoltaic
const PV_SUBSIDY_RATE = 1250; // €/kWp (kept for backward compatibility)
const PV_SUBSIDY_PERCENTAGE = 0.50; // 50% of costs (kept for backward compatibility)
const PV_MAX_SIZE = 30; // kWp
const BATTERY_MAX_SUBSIDY = 2250; // € for 9 kWh
const PV_PREFINANCING_MAX = 10000; // €
const BATTERY_PREFINANCING_MAX = 2250; // €

// PV subsidy modes - Official Klimabonus 2026
const PV_MODE = {
  FEED_IN: 'feedIn',
  SELF_CONSUMPTION: 'selfConsumption'
};

const PV_SUBSIDY_RATES = {
  feedIn: {
    percentage: 0.20,   // 20% of actual costs
    maxPerKWp: 500      // €500/kWp maximum
  },
  selfConsumption: {
    percentage: 0.50,   // 50% of actual costs
    maxPerKWp: 1250     // €1,250/kWp maximum
  }
}

// Heat Pumps
const HEAT_PUMP_BASE = {
  airWater: {
    newBuilding: 3000,
    existingBuilding: {
      baseMax: 5000,      // For systems <10 kW
      ratePerKW: 500,     // €500 per kW for systems >=10 kW
      maxSubsidy: 12000   // Maximum subsidy cap
    }
  },
  geothermal: {
    newBuilding: 8000,
    existingBuilding: {
      baseMax: 8000,      // For systems <10 kW
      ratePerKW: 800,     // €800 per kW for systems >=10 kW
      maxSubsidy: 12000   // Maximum subsidy cap
    }
  }
};
const DEFAULT_HEAT_PUMP_CAPACITY = 8;  // kW - Default assumption for typical residential
const HEAT_PUMP_REPLACEMENT_BONUS = 0.50; // +50% when replacing 10+ year old system
const OIL_TANK_REMOVAL_BONUS = 2000; // €

// Insulation (€/m²)
const INSULATION_RATES = {
  exterior: {
    ecological: { standard1: 85, standard2: 75, standard3: 70 },
    mineral: { standard1: 60, standard2: 50, standard3: 45 },
    fossil: { standard1: 40, standard2: 30, standard3: 25 }
  },
  interior: {  // Walls to unheated spaces, ceiling, floor slabs - Official "Unheated Zone" rates
    ecological: { standard1: 45, standard2: 35, standard3: 30 },
    mineral: { standard1: 35, standard2: 25, standard3: 20 },
    fossil: { standard1: 30, standard2: 20, standard3: 15 }
  }
};

// Savings Estimates (percentage reductions)
const SAVINGS_RATES = {
  solar: { min: 0.40, max: 0.60, avg: 0.50 }, // 40-60% electricity reduction
  heatPump: { min: 0.50, max: 0.70, avg: 0.60 }, // 50-70% heating reduction
  insulation: { min: 0.20, max: 0.30, avg: 0.25 } // 20-30% heating reduction
};

// ============================================================================
// MUNICIPAL SUBSIDIES DATA
// ============================================================================

let communesData = {};

// Load communes data
async function loadCommunesData() {
  try {
    const response = await fetch('data/communes.json');
    communesData = await response.json();
  } catch (error) {
    console.error('Error loading communes data:', error);
  }
}

// Initialize on load
loadCommunesData();

/**
 * Get municipal bonus information from postal code
 */
function getMunicipalBonus(postalCode) {
  const prefix = postalCode.substring(0, 3); // L-1, L-2, L-4, etc.
  return communesData[prefix] || null;
}

// ============================================================================
// PHOTOVOLTAIC CALCULATIONS
// ============================================================================

/**
 * Calculate photovoltaic subsidies
 * @param {number} systemSize - kWp (kilowatt-peak)
 * @param {boolean} hasBattery - Include battery storage
 * @param {string} postalCode - For municipal bonus
 * @param {string} mode - 'feedIn' or 'selfConsumption' (default: selfConsumption)
 * @returns {object} Subsidy breakdown
 */
function calculatePVSubsidies(systemSize, hasBattery, postalCode, mode = PV_MODE.SELF_CONSUMPTION) {
  // Get rate based on mode
  const rate = PV_SUBSIDY_RATES[mode];

  // State subsidy based on selected mode
  const stateSubsidy = systemSize * rate.maxPerKWp;

  // Battery subsidy (only for self-consumption mode)
  const batterySubsidy = (mode === PV_MODE.SELF_CONSUMPTION && hasBattery) ? BATTERY_MAX_SUBSIDY : 0;

  // Pre-financing available
  const prefinancing = Math.min(PV_PREFINANCING_MAX, stateSubsidy) + (hasBattery ? BATTERY_PREFINANCING_MAX : 0);

  // Municipal bonus
  const municipal = getMunicipalBonus(postalCode);
  let municipalBonus = 0;
  let municipalName = null;

  if (municipal) {
    const totalBase = stateSubsidy + batterySubsidy;
    municipalBonus = totalBase * municipal.bonus_rate;
    if (municipal.bonus_cap) {
      municipalBonus = Math.min(municipalBonus, municipal.bonus_cap);
    }
    municipalName = municipal.name;
  }

  return {
    stateSubsidy,
    batterySubsidy,
    municipalBonus,
    municipalName,
    prefinancing,
    totalSubsidy: stateSubsidy + batterySubsidy + municipalBonus
  };
}

// ============================================================================
// HEAT PUMP CALCULATIONS
// ============================================================================

/**
 * Calculate heat pump subsidies
 * @param {string} pumpType - 'airWater' or 'geothermal'
 * @param {boolean} isExistingBuilding - Building >10 years old
 * @param {boolean} isReplacement - Replacing 10+ year old system
 * @param {boolean} hasOilTank - Removing old oil tank
 * @param {string} postalCode - For municipal bonus
 * @param {number} capacity - Heat pump capacity in kW (default: 8 kW)
 * @returns {object} Subsidy breakdown
 */
function calculateHeatPumpSubsidies(pumpType, isExistingBuilding, isReplacement, hasOilTank, postalCode, capacity = DEFAULT_HEAT_PUMP_CAPACITY) {
  // Base subsidy - capacity-based calculation for existing buildings
  const buildingStatus = isExistingBuilding ? 'existingBuilding' : 'newBuilding';
  let stateSubsidy;

  if (isExistingBuilding && typeof HEAT_PUMP_BASE[pumpType][buildingStatus] === 'object') {
    // Capacity-based calculation for existing buildings
    const config = HEAT_PUMP_BASE[pumpType][buildingStatus];
    if (capacity <= 10) {
      stateSubsidy = config.baseMax;
    } else {
      stateSubsidy = Math.min(capacity * config.ratePerKW, config.maxSubsidy);
    }
  } else {
    // Flat rate for new buildings
    stateSubsidy = HEAT_PUMP_BASE[pumpType][buildingStatus];
  }

  // Replacement bonus (+50% if replacing 10+ year old fossil system)
  const replacementBonus = isReplacement ? stateSubsidy * HEAT_PUMP_REPLACEMENT_BONUS : 0;

  // Oil tank removal bonus
  const oilTankBonus = hasOilTank ? OIL_TANK_REMOVAL_BONUS : 0;

  // Total state subsidy
  const totalStateSubsidy = stateSubsidy + replacementBonus + oilTankBonus;

  // Municipal bonus
  const municipal = getMunicipalBonus(postalCode);
  let municipalBonus = 0;
  let municipalName = null;

  if (municipal) {
    municipalBonus = totalStateSubsidy * municipal.bonus_rate;
    if (municipal.bonus_cap) {
      municipalBonus = Math.min(municipalBonus, municipal.bonus_cap);
    }
    municipalName = municipal.name;
  }

  return {
    baseSubsidy: stateSubsidy,
    replacementBonus,
    oilTankBonus,
    stateSubsidy: totalStateSubsidy,
    municipalBonus,
    municipalName,
    totalSubsidy: totalStateSubsidy + municipalBonus
  };
}

// ============================================================================
// INSULATION CALCULATIONS
// ============================================================================

/**
 * Calculate insulation subsidies
 * @param {string} location - 'exterior' or 'interior'
 * @param {string} material - 'ecological', 'mineral', or 'fossil'
 * @param {number} area - Square meters
 * @param {string} standard - 'standard1', 'standard2', or 'standard3'
 * @param {string} postalCode - For municipal bonus
 * @returns {object} Subsidy breakdown
 */
function calculateInsulationSubsidies(location, material, area, standard, postalCode) {
  // Get rate per m²
  const ratePerM2 = INSULATION_RATES[location][material][standard];

  // State subsidy
  const stateSubsidy = area * ratePerM2;

  // Municipal bonus
  const municipal = getMunicipalBonus(postalCode);
  let municipalBonus = 0;
  let municipalName = null;

  if (municipal) {
    municipalBonus = stateSubsidy * municipal.bonus_rate;
    if (municipal.bonus_cap) {
      municipalBonus = Math.min(municipalBonus, municipal.bonus_cap);
    }
    municipalName = municipal.name;
  }

  return {
    area,
    ratePerM2,
    stateSubsidy,
    municipalBonus,
    municipalName,
    totalSubsidy: stateSubsidy + municipalBonus
  };
}

// ============================================================================
// SAVINGS CALCULATIONS
// ============================================================================

/**
 * Calculate annual energy savings
 * @param {number} currentEnergyCost - Current annual energy cost (€)
 * @param {boolean} hasSolar - Installing solar panels
 * @param {boolean} hasHeatPump - Installing heat pump
 * @param {boolean} hasInsulation - Installing insulation
 * @returns {object} Savings breakdown
 */
function calculateSavings(currentEnergyCost, hasSolar, hasHeatPump, hasInsulation) {
  // Assume 60% of energy cost is heating, 40% is electricity
  const heatingCost = currentEnergyCost * 0.60;
  const electricityCost = currentEnergyCost * 0.40;

  // Solar savings (reduces electricity)
  const solarSavings = hasSolar ? electricityCost * SAVINGS_RATES.solar.avg : 0;

  // Heat pump savings (reduces heating)
  const heatPumpSavings = hasHeatPump ? heatingCost * SAVINGS_RATES.heatPump.avg : 0;

  // Insulation savings (reduces heating demand)
  const insulationSavings = hasInsulation ? heatingCost * SAVINGS_RATES.insulation.avg : 0;

  // Total annual savings
  const totalSavings = solarSavings + heatPumpSavings + insulationSavings;

  // New annual cost
  const newEnergyCost = currentEnergyCost - totalSavings;

  return {
    currentCost: currentEnergyCost,
    solarSavings: Math.round(solarSavings),
    heatPumpSavings: Math.round(heatPumpSavings),
    insulationSavings: Math.round(insulationSavings),
    totalSavings: Math.round(totalSavings),
    newCost: Math.round(newEnergyCost),
    savingsPercentage: Math.round((totalSavings / currentEnergyCost) * 100)
  };
}

// ============================================================================
// TOPUP SOCIAL
// ============================================================================

/**
 * Calculate Topup Social bonus
 * @param {number} totalStateSubsidy - Total state subsidies
 * @param {boolean} isEligible - Low income household
 * @returns {number} Additional subsidy amount
 */
function calculateTopupSocial(totalStateSubsidy, isEligible) {
  // Topup Social can double the state subsidy (100% bonus)
  return isEligible ? totalStateSubsidy : 0;
}

// ============================================================================
// MAIN CALCULATION FUNCTION
// ============================================================================

/**
 * Calculate all subsidies and savings
 * @param {object} formData - All form inputs
 * @returns {object} Complete results
 */
function calculateAllSubsidies(formData) {
  const results = {
    pv: null,
    heatPump: null,
    exteriorInsulation: null,
    interiorInsulation: null,
    savings: null,
    topupSocial: 0,
    totalStateSubsidy: 0,
    totalMunicipalBonus: 0,
    totalSubsidy: 0,
    prefinancing: 0
  };

  // Photovoltaic
  if (formData.hasSolar) {
    results.pv = calculatePVSubsidies(
      formData.solarSize,
      formData.hasBattery,
      formData.postalCode,
      PV_MODE.SELF_CONSUMPTION  // Default to self-consumption mode (€1,250/kWp)
    );
    results.prefinancing += results.pv.prefinancing;
  }

  // Heat Pump
  if (formData.hasHeatPump) {
    results.heatPump = calculateHeatPumpSubsidies(
      formData.heatPumpType,
      formData.buildingAge > 10,
      formData.heatingSystemAge > 10,
      formData.hasOilTank,
      formData.postalCode,
      DEFAULT_HEAT_PUMP_CAPACITY  // Default 8 kW capacity
    );
  }

  // Exterior Insulation
  if (formData.hasExteriorInsulation) {
    results.exteriorInsulation = calculateInsulationSubsidies(
      'exterior',
      formData.insulationMaterial,
      formData.exteriorArea,
      'standard2', // Use standard2 as default
      formData.postalCode
    );
  }

  // Interior Insulation
  if (formData.hasInteriorInsulation) {
    results.interiorInsulation = calculateInsulationSubsidies(
      'interior',
      formData.insulationMaterial,
      formData.interiorArea,
      'standard2',
      formData.postalCode
    );
  }

  // Calculate totals
  const subsidies = [results.pv, results.heatPump, results.exteriorInsulation, results.interiorInsulation];
  subsidies.forEach(subsidy => {
    if (subsidy) {
      results.totalStateSubsidy += subsidy.stateSubsidy || subsidy.stateSubsidy;
      results.totalMunicipalBonus += subsidy.municipalBonus || 0;
    }
  });

  // Topup Social
  if (formData.isLowIncome) {
    results.topupSocial = calculateTopupSocial(results.totalStateSubsidy, true);
  }

  // Total subsidies
  results.totalSubsidy = results.totalStateSubsidy + results.totalMunicipalBonus + results.topupSocial;

  // Savings calculation
  results.savings = calculateSavings(
    formData.currentEnergyCost,
    formData.hasSolar,
    formData.hasHeatPump,
    formData.hasExteriorInsulation || formData.hasInteriorInsulation
  );

  return results;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Format currency for display
 */
function formatCurrency(amount) {
  return new Intl.NumberFormat('fr-LU', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Estimate system size from house size
 */
function estimateSystemSize(houseSize) {
  const sizeMap = {
    'small': 5,       // Small house: 5 kWp
    'medium': 8,      // Medium house: 8 kWp
    'large': 10,      // Large house: 10 kWp
    'very_large': 12  // Very large house: 12 kWp
  };
  return sizeMap[houseSize] || 8;
}

/**
 * Estimate insulation area from house size
 */
function estimateInsulationArea(houseSize) {
  const areaMap = {
    'small': { exterior: 100, interior: 60 },
    'medium': { exterior: 150, interior: 80 },
    'large': { exterior: 200, interior: 100 },
    'very_large': { exterior: 300, interior: 150 }
  };
  return areaMap[houseSize] || areaMap['medium'];
}
