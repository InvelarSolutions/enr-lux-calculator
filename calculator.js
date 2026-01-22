/**
 * ENR LUX Calculator - Form Logic & Flow Control
 */

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

let currentQuestion = 1;
let totalQuestions = 12;
let formData = {};
let selectedProducts = [];

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize language
    initializeLanguage();

    // Initialize form
    updateProgress();

    // Add city select listener
    const citySelect = document.getElementById('citySelect');
    if (citySelect) {
        citySelect.addEventListener('change', checkMunicipalBonus);
    }

    // Form submission
    document.getElementById('calculatorForm').addEventListener('submit', function(e) {
        e.preventDefault();
        calculateResults();
    });

    // Track product selections
    document.querySelectorAll('input[name="products"]').forEach(input => {
        input.addEventListener('change', updateSelectedProducts);
    });

    // Track "Book Audit" button clicks
    document.addEventListener('click', function(e) {
        if (e.target.matches('a[href="audit-gratuit.html"], a[data-i18n="btn_book_audit"]')) {
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Schedule', {
                    content_name: 'Free Audit Booking Clicked'
                });
            }
        }
    });
});

/**
 * Initialize language from localStorage
 */
function initializeLanguage() {
    // Wait a bit for translations.js to load
    setTimeout(() => {
        if (typeof translate !== 'undefined') {
            updateCalculatorLanguage();
        }
    }, 100);
}

/**
 * Update all calculator text based on current language
 */
function updateCalculatorLanguage() {
    // Update header
    const header = document.querySelector('.header h1');
    if (header) header.textContent = translate('header_title');

    const subtitle = document.querySelector('.header .subtitle');
    if (subtitle) subtitle.textContent = translate('header_subtitle');

    // Update buttons
    document.querySelectorAll('.btn-next').forEach(btn => {
        btn.textContent = translate('btn_next');
    });

    document.querySelectorAll('.btn-prev').forEach(btn => {
        btn.textContent = translate('btn_prev');
    });

    const calcBtn = document.querySelector('.btn-calculate');
    if (calcBtn) calcBtn.textContent = translate('btn_calculate');

    // Update results button
    const bookAuditBtn = document.querySelector('.results-actions .btn-primary');
    if (bookAuditBtn) bookAuditBtn.textContent = translate('btn_book_audit');

    const newSimBtn = document.querySelector('.results-actions .btn-secondary');
    if (newSimBtn) newSimBtn.textContent = translate('btn_new_simulation');

    // Update question titles and options
    updateQuestionTranslations();

    // Update progress text
    updateProgress();

    console.log('Calculator language updated to:', currentLanguage);
}

// ============================================================================
// NAVIGATION
// ============================================================================

/**
 * Move to next question
 */
function nextQuestion(current) {
    // Validate current question
    if (!validateQuestion(current)) {
        alert('Veuillez répondre à la question avant de continuer.');
        return;
    }

    // Check for ineligibility (not owner)
    if (current === 1) {
        const isOwner = document.querySelector('input[name="isOwner"]:checked').value;
        if (isOwner === 'no') {
            showIneligibleMessage();
            return;
        }
    }

    // Save current answer
    saveAnswer(current);

    // Add slide-out animation to current question
    const currentSection = document.getElementById(`q${current}`);
    currentSection.classList.add('slide-out-left');

    // Wait for animation to complete before showing next
    setTimeout(() => {
        currentSection.classList.remove('active', 'slide-out-left');
    }, 400);

    // Find next visible question
    let next = current + 1;
    while (next <= totalQuestions) {
        const nextSection = document.getElementById(`q${next}`);

        // Check if question is conditional
        if (nextSection.classList.contains('conditional')) {
            const requires = nextSection.getAttribute('data-requires');
            if (!shouldShowQuestion(requires)) {
                next++;
                continue;
            }
        }

        break;
    }

    // Show next question
    if (next <= totalQuestions) {
        setTimeout(() => {
            document.getElementById(`q${next}`).classList.add('active');
            currentQuestion = next;
            updateProgress();
            window.scrollTo(0, 0);
        }, 200);
    }
}

/**
 * Move to previous question
 */
function prevQuestion(current) {
    // Add slide-out animation to current question
    const currentSection = document.getElementById(`q${current}`);
    currentSection.classList.add('slide-out-right');

    // Wait for animation to complete before showing previous
    setTimeout(() => {
        currentSection.classList.remove('active', 'slide-out-right');
    }, 400);

    // Find previous visible question
    let prev = current - 1;
    while (prev >= 1) {
        const prevSection = document.getElementById(`q${prev}`);

        // Check if question is conditional
        if (prevSection.classList.contains('conditional')) {
            const requires = prevSection.getAttribute('data-requires');
            if (!shouldShowQuestion(requires)) {
                prev--;
                continue;
            }
        }

        break;
    }

    if (prev >= 1) {
        setTimeout(() => {
            document.getElementById(`q${prev}`).classList.add('active');
            currentQuestion = prev;
            updateProgress();
            window.scrollTo(0, 0);
        }, 200);
    }
}

/**
 * Check if conditional question should be shown
 */
function shouldShowQuestion(requiresString) {
    if (!requiresString) return true;

    const requirements = requiresString.split(',');
    return requirements.some(req => {
        const checkbox = document.getElementById(req.trim());
        return checkbox && checkbox.checked;
    });
}

// ============================================================================
// VALIDATION
// ============================================================================

/**
 * Validate current question
 */
function validateQuestion(questionNum) {
    const section = document.getElementById(`q${questionNum}`);

    // Check radio buttons
    const radios = section.querySelectorAll('input[type="radio"]');
    if (radios.length > 0) {
        const radioName = radios[0].name;
        const checked = section.querySelector(`input[name="${radioName}"]:checked`);
        if (!checked) return false;
    }

    // Check checkboxes (for product selection)
    if (questionNum === 4) {
        const anyChecked = section.querySelector('input[type="checkbox"]:checked');
        if (!anyChecked) return false;
    }

    // Check required text inputs
    const requiredInputs = section.querySelectorAll('input[required]:not([type="radio"]):not([type="checkbox"])');
    for (let input of requiredInputs) {
        if (!input.value.trim()) return false;
    }

    return true;
}

// ============================================================================
// DATA MANAGEMENT
// ============================================================================

/**
 * Save answer to form data
 */
function saveAnswer(questionNum) {
    const section = document.getElementById(`q${questionNum}`);

    // Save radio button values
    const radios = section.querySelectorAll('input[type="radio"]:checked');
    radios.forEach(radio => {
        formData[radio.name] = radio.value;
    });

    // Save checkbox values
    const checkboxes = section.querySelectorAll('input[type="checkbox"]:checked');
    checkboxes.forEach(checkbox => {
        if (!formData[checkbox.name]) {
            formData[checkbox.name] = [];
        }
        if (Array.isArray(formData[checkbox.name])) {
            formData[checkbox.name].push(checkbox.value);
        } else {
            formData[checkbox.name] = checkbox.value;
        }
    });

    // Save text inputs
    const textInputs = section.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="number"]');
    textInputs.forEach(input => {
        if (input.value.trim()) {
            formData[input.name] = input.value;
        }
    });
}

/**
 * Update selected products list
 */
function updateSelectedProducts() {
    selectedProducts = [];
    document.querySelectorAll('input[name="products"]:checked').forEach(input => {
        selectedProducts.push(input.value);
    });
}

// ============================================================================
// PROGRESS TRACKING
// ============================================================================

/**
 * Update progress bar
 */
function updateProgress() {
    const progress = (currentQuestion / totalQuestions) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;

    // Use translation with placeholders
    const progressText = translate('progress_text')
        .replace('{current}', currentQuestion)
        .replace('{total}', totalQuestions);

    document.getElementById('progressText').textContent = progressText;
}

/**
 * Update question translations (simplified version - full implementation would update each question)
 */
function updateQuestionTranslations() {
    // This is a placeholder - full implementation would update all question text
    // For now, the calculator will work in French and can be extended
    console.log('Updating question translations for language:', currentLanguage);
}

// ============================================================================
// MUNICIPAL BONUS CHECK
// ============================================================================

/**
 * Check and display municipal bonus info
 */
function checkMunicipalBonus() {
    const citySelect = document.getElementById('citySelect');
    const postalCode = citySelect ? citySelect.value : '';
    const cityName = citySelect ? citySelect.options[citySelect.selectedIndex].text : '';
    const communeInfo = document.getElementById('communeInfo');

    if (postalCode && postalCode !== '') {
        const municipal = getMunicipalBonus(postalCode);
        if (municipal && municipal.bonus_rate > 0) {
            const bonusText = municipal.bonus_cap
                ? `+${municipal.bonus_rate * 100}% (max €${municipal.bonus_cap.toLocaleString()})`
                : `+${municipal.bonus_rate * 100}%`;

            communeInfo.innerHTML = `
                ✓ <strong>${cityName}</strong>: Subvention communale ${bonusText} de la subvention d'État
            `;
            communeInfo.style.display = 'block';
            communeInfo.style.color = '#10b981';
            communeInfo.style.padding = '10px';
            communeInfo.style.background = '#f0fdf4';
            communeInfo.style.borderRadius = '8px';
            communeInfo.style.marginTop = '10px';
        } else {
            communeInfo.innerHTML = `✓ <strong>${cityName}</strong>: Aucune subvention communale additionnelle`;
            communeInfo.style.display = 'block';
            communeInfo.style.color = '#64748b';
            communeInfo.style.padding = '10px';
            communeInfo.style.background = '#f8fafc';
            communeInfo.style.borderRadius = '8px';
            communeInfo.style.marginTop = '10px';
        }
    } else {
        communeInfo.style.display = 'none';
    }
}

// ============================================================================
// RESULTS CALCULATION
// ============================================================================

/**
 * Calculate and display results
 */
function calculateResults() {
    // Collect all form data
    saveAnswer(12);

    // Prepare calculation data
    const calculationData = prepareCalculationData();

    // Calculate subsidies
    const results = calculateAllSubsidies(calculationData);

    // Display detailed results directly on website
    displayResults(results, calculationData);

    // Hide form, show results section
    document.getElementById('calculatorForm').style.display = 'none';
    document.querySelector('.progress-container').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'block';

    // Facebook Pixel: Track calculator completion
    if (typeof fbq !== 'undefined') {
        fbq('track', 'AddToCart', {
            value: results.totalSubsidy,
            currency: 'EUR',
            content_name: 'Calculator Completed'
        });
    }

    window.scrollTo(0, 0);
}

/**
 * Prepare data for calculation
 */
function prepareCalculationData() {
    const data = {
        // Products
        hasSolar: selectedProducts.includes('solar'),
        hasHeatPump: selectedProducts.includes('heatpump'),
        hasExteriorInsulation: selectedProducts.includes('exteriorInsulation'),
        hasInteriorInsulation: selectedProducts.includes('interiorInsulation'),

        // Solar details (derived from house size)
        solarSize: formData.houseSize ? estimateSystemSize(formData.houseSize) : 8,
        hasBattery: formData.hasBattery === 'yes',

        // Heat pump details
        heatPumpType: formData.heatPumpType === 'advice' ? 'airWater' : formData.heatPumpType || 'airWater',
        heatingSystemAge: formData.heatingAge === 'old' ? 15 : 5,
        hasOilTank: formData.hasOilTank === 'yes',

        // Insulation details
        insulationMaterial: formData.insulationMaterial === 'advice' ? 'ecological' : formData.insulationMaterial || 'ecological',

        // Building details
        buildingAge: formData.buildingAge === 'old' ? 15 : 5,

        // Location (from city selector)
        postalCode: formData.citySelect || 'L-0',

        // Energy costs
        currentEnergyCost: parseInt(formData.customEnergyCost || formData.energyCost || 3000),

        // Income (assume not low income since we removed this question)
        isLowIncome: false
    };

    // Estimate insulation areas
    if (data.hasExteriorInsulation || data.hasInteriorInsulation) {
        const areas = estimateInsulationArea(formData.houseSize || 'medium');
        data.exteriorArea = areas.exterior;
        data.interiorArea = areas.interior;
    }

    return data;
}

/**
 * Display calculation results
 */
function displayResults(results, inputData) {
    const resultsContent = document.getElementById('resultsContent');

    let html = '<div class="results-container">';

    // Summary highlight
    html += `
        <div class="result-highlight">
            <h3>Total des Subventions: ${formatCurrency(results.totalSubsidy)}</h3>
            <p>Économies Annuelles: ${formatCurrency(results.savings.totalSavings)}/an</p>
        </div>
    `;

    // Pre-financing info
    if (results.prefinancing > 0) {
        html += `
            <div class="result-card" style="border-left-color: #ff9800;">
                <h3>🎉 Préfinancement Disponible</h3>
                <div class="result-row">
                    <span class="result-label">Montant préfinancé:</span>
                    <span class="result-value">${formatCurrency(results.prefinancing)}</span>
                </div>
                <p style="margin-top: 1rem; color: #666;">
                    <strong>Pas besoin d'avancer les fonds!</strong><br>
                    Cette somme sera déduite directement de votre facture d'installation.
                </p>
            </div>
        `;
    }

    // Photovoltaic results
    if (results.pv) {
        html += `
            <div class="result-card">
                <h3>Panneaux Photovoltaïques (${inputData.solarSize} kWp)</h3>
                <div class="result-row">
                    <span class="result-label">Subvention d'État:</span>
                    <span class="result-value">${formatCurrency(results.pv.stateSubsidy)}</span>
                </div>
        `;

        if (results.pv.batterySubsidy > 0) {
            html += `
                <div class="result-row">
                    <span class="result-label">Subvention batterie (9 kWh):</span>
                    <span class="result-value">${formatCurrency(results.pv.batterySubsidy)}</span>
                </div>
            `;
        }

        if (results.pv.municipalBonus > 0) {
            html += `
                <div class="result-row">
                    <span class="result-label">Subvention ${results.pv.municipalName}:</span>
                    <span class="result-value">${formatCurrency(results.pv.municipalBonus)}</span>
                </div>
            `;
        }

        html += `
                <div class="result-row" style="border-top: 2px solid #2d8f3c; margin-top: 0.5rem; padding-top: 0.5rem;">
                    <span class="result-label"><strong>Total Panneaux Solaires:</strong></span>
                    <span class="result-value" style="font-size: 1.25rem;">${formatCurrency(results.pv.totalSubsidy)}</span>
                </div>
                <div class="result-row">
                    <span class="result-label">Économies annuelles:</span>
                    <span class="result-value">${formatCurrency(results.savings.solarSavings)}/an</span>
                </div>
            </div>
        `;
    }

    // Heat pump results
    if (results.heatPump) {
        html += `
            <div class="result-card">
                <h3>Pompe à Chaleur</h3>
                <div class="result-row">
                    <span class="result-label">Subvention de base:</span>
                    <span class="result-value">${formatCurrency(results.heatPump.baseSubsidy)}</span>
                </div>
        `;

        if (results.heatPump.replacementBonus > 0) {
            html += `
                <div class="result-row">
                    <span class="result-label">Bonus remplacement (+50%):</span>
                    <span class="result-value">${formatCurrency(results.heatPump.replacementBonus)}</span>
                </div>
            `;
        }

        if (results.heatPump.oilTankBonus > 0) {
            html += `
                <div class="result-row">
                    <span class="result-label">Bonus cuve mazout:</span>
                    <span class="result-value">${formatCurrency(results.heatPump.oilTankBonus)}</span>
                </div>
            `;
        }

        if (results.heatPump.municipalBonus > 0) {
            html += `
                <div class="result-row">
                    <span class="result-label">Subvention ${results.heatPump.municipalName}:</span>
                    <span class="result-value">${formatCurrency(results.heatPump.municipalBonus)}</span>
                </div>
            `;
        }

        html += `
                <div class="result-row" style="border-top: 2px solid #2d8f3c; margin-top: 0.5rem; padding-top: 0.5rem;">
                    <span class="result-label"><strong>Total Pompe à Chaleur:</strong></span>
                    <span class="result-value" style="font-size: 1.25rem;">${formatCurrency(results.heatPump.totalSubsidy)}</span>
                </div>
                <div class="result-row">
                    <span class="result-label">Économies annuelles:</span>
                    <span class="result-value">${formatCurrency(results.savings.heatPumpSavings)}/an</span>
                </div>
            </div>
        `;
    }

    // Insulation results
    if (results.exteriorInsulation || results.interiorInsulation) {
        html += '<div class="result-card"><h3>Isolation</h3>';

        if (results.exteriorInsulation) {
            html += `
                <div class="result-row">
                    <span class="result-label">Isolation extérieure (${results.exteriorInsulation.area}m²):</span>
                    <span class="result-value">${formatCurrency(results.exteriorInsulation.stateSubsidy)}</span>
                </div>
            `;
            if (results.exteriorInsulation.municipalBonus > 0) {
                html += `
                    <div class="result-row">
                        <span class="result-label">Bonus communal extérieur:</span>
                        <span class="result-value">${formatCurrency(results.exteriorInsulation.municipalBonus)}</span>
                    </div>
                `;
            }
        }

        if (results.interiorInsulation) {
            html += `
                <div class="result-row">
                    <span class="result-label">Isolation intérieure (${results.interiorInsulation.area}m²):</span>
                    <span class="result-value">${formatCurrency(results.interiorInsulation.stateSubsidy)}</span>
                </div>
            `;
            if (results.interiorInsulation.municipalBonus > 0) {
                html += `
                    <div class="result-row">
                        <span class="result-label">Bonus communal intérieur:</span>
                        <span class="result-value">${formatCurrency(results.interiorInsulation.municipalBonus)}</span>
                    </div>
                `;
            }
        }

        const totalInsulation = (results.exteriorInsulation?.totalSubsidy || 0) + (results.interiorInsulation?.totalSubsidy || 0);
        html += `
                <div class="result-row" style="border-top: 2px solid #2d8f3c; margin-top: 0.5rem; padding-top: 0.5rem;">
                    <span class="result-label"><strong>Total Isolation:</strong></span>
                    <span class="result-value" style="font-size: 1.25rem;">${formatCurrency(totalInsulation)}</span>
                </div>
                <div class="result-row">
                    <span class="result-label">Économies annuelles:</span>
                    <span class="result-value">${formatCurrency(results.savings.insulationSavings)}/an</span>
                </div>
            </div>
        `;
    }

    // Topup Social
    if (results.topupSocial > 0) {
        html += `
            <div class="result-card" style="border-left-color: #2196f3;">
                <h3>Topup Social</h3>
                <div class="result-row">
                    <span class="result-label">Aide supplémentaire possible:</span>
                    <span class="result-value">${formatCurrency(results.topupSocial)}</span>
                </div>
                <p style="margin-top: 1rem; color: #666; font-size: 0.875rem;">
                    Sous réserve d'éligibilité. Demande séparée à effectuer auprès du Ministère du Logement.
                </p>
            </div>
        `;
    }

    // Savings summary
    html += `
        <div class="result-card">
            <h3>Résumé des Économies</h3>
            <div class="result-row">
                <span class="result-label">Coût énergétique actuel:</span>
                <span class="result-value">${formatCurrency(results.savings.currentCost)}/an</span>
            </div>
            <div class="result-row">
                <span class="result-label">Nouveau coût estimé:</span>
                <span class="result-value">${formatCurrency(results.savings.newCost)}/an</span>
            </div>
            <div class="result-row" style="border-top: 2px solid #2d8f3c; margin-top: 0.5rem; padding-top: 0.5rem;">
                <span class="result-label"><strong>Économies totales:</strong></span>
                <span class="result-value" style="font-size: 1.25rem; color: #4caf50;">
                    ${formatCurrency(results.savings.totalSavings)}/an (${results.savings.savingsPercentage}%)
                </span>
            </div>
        </div>
    `;

    // Call to action
    html += `
        <div class="result-card" style="background: linear-gradient(135deg, #2d8f3c 0%, #4caf50 100%); color: white; border-left: none;">
            <h3>⏰ Offre Limitée - 7 Jours</h3>
            <p style="margin: 1rem 0;">Réservez votre évaluation gratuite et recevez:</p>
            <ul style="margin-left: 1.5rem; line-height: 1.8;">
                <li>Audit énergétique à domicile OFFERT (valeur €300)</li>
                <li>Devis détaillé sans engagement</li>
                <li>Accompagnement complet pour vos demandes de subventions</li>
                <li>Liste des installateurs agréés au préfinancement</li>
            </ul>
        </div>
    `;

    html += '</div>';

    resultsContent.innerHTML = html;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Show ineligible message
 */
function showIneligibleMessage() {
    document.getElementById('calculatorForm').style.display = 'none';
    document.querySelector('.progress-container').style.display = 'none';
    document.getElementById('ineligibleMessage').style.display = 'block';
}

/**
 * Copy results to clipboard
 */
function copyResults() {
    const resultsText = document.getElementById('resultsContent').innerText;
    navigator.clipboard.writeText(resultsText).then(() => {
        alert('Résultats copiés dans le presse-papier!');
    });
}

/**
 * Print results
 */
function printResults() {
    window.print();
}

/**
 * Reset calculator
 */
function resetCalculator() {
    location.reload();
}

// ============================================================================
// N8N WEBHOOK INTEGRATION
// ============================================================================

/**
 * Get selected city name
 */
function getCityName() {
    const citySelect = document.getElementById('citySelect');
    if (citySelect && citySelect.selectedIndex > 0) {
        return citySelect.options[citySelect.selectedIndex].text;
    }
    return '';
}

/**
 * Send form data to n8n webhook for email automation
 */
async function sendToN8N(formData, calculationData, results) {
    console.log('🚀 sendToN8N function called!');

    // n8n webhook URL for email automation
    const N8N_WEBHOOK_URL = 'https://mesaides.app.n8n.cloud/webhook/calculator-submission';

    console.log('📡 Webhook URL:', N8N_WEBHOOK_URL);

    // Skip if webhook URL not configured
    if (N8N_WEBHOOK_URL === 'YOUR_N8N_WEBHOOK_URL_HERE') {
        console.log('N8N webhook not configured. Skipping email automation.');
        return;
    }

    console.log('📝 Form data:', formData);
    console.log('📊 Calculation data:', calculationData);
    console.log('💰 Results:', results);

    // Prepare data payload for n8n
    const payload = {
        // Contact Information
        firstName: formData.firstName || '',
        lastName: formData.lastName || '',
        email: formData.email || '',
        phone: formData.phone || '',
        contactMethod: formData.contactMethod || [],

        // Location
        postalCode: calculationData.postalCode,
        cityName: getCityName(),

        // Products Selected
        products: {
            solar: calculationData.hasSolar,
            heatPump: calculationData.hasHeatPump,
            exteriorInsulation: calculationData.hasExteriorInsulation,
            interiorInsulation: calculationData.hasInteriorInsulation
        },

        // Solar Details
        solar: calculationData.hasSolar ? {
            systemSize: calculationData.solarSize,
            hasBattery: calculationData.hasBattery
        } : null,

        // Results Summary
        results: {
            totalSubsidy: results.totalSubsidy,
            totalStateSubsidy: results.totalStateSubsidy,
            totalMunicipalBonus: results.totalMunicipalBonus,
            topupSocial: results.topupSocial,
            prefinancing: results.prefinancing,
            annualSavings: results.savings.totalSavings,
            savingsPercentage: results.savings.savingsPercentage,
            currentEnergyCost: results.savings.currentCost,
            newEnergyCost: results.savings.newCost
        },

        // Detailed Results for Email
        detailedResults: {
            pv: results.pv,
            heatPump: results.heatPump,
            exteriorInsulation: results.exteriorInsulation,
            interiorInsulation: results.interiorInsulation
        },

        // Timestamp
        submittedAt: new Date().toISOString(),

        // Language preference (if available from i18n)
        language: window.i18n ? window.i18n.getCurrentLanguage() : 'fr'
    };

    try {
        console.log('Sending data to n8n...', payload);

        const response = await fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors', // Bypass CORS for webhook
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });

        console.log('✅ Data sent to n8n (no-cors mode)');
        // Note: With no-cors mode, we can't read the response, but data is sent
    } catch (error) {
        console.error('❌ Error sending data to n8n:', error);
        // Don't show error to user - email automation is background process
    }
}
