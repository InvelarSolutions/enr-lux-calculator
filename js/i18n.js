/**
 * i18n - Internationalization for mesaideenergie.info
 * Supports: French, English, Luxembourgish, Portuguese
 */

class I18n {
    constructor() {
        this.currentLang = 'fr'; // Default language
        this.translations = {};
        this.supportedLanguages = ['fr', 'en', 'lb', 'pt'];
    }

    /**
     * Initialize i18n system
     */
    async init() {
        // Get saved language from localStorage or browser default
        const savedLang = localStorage.getItem('preferredLanguage');
        const browserLang = navigator.language.substring(0, 2);

        // Determine initial language
        if (savedLang && this.supportedLanguages.includes(savedLang)) {
            this.currentLang = savedLang;
        } else if (this.supportedLanguages.includes(browserLang)) {
            this.currentLang = browserLang;
        }

        // Load the language
        await this.loadLanguage(this.currentLang);

        // Update UI
        this.updateLanguageButtons();
        this.translatePage();

        // Set up language switcher buttons
        this.setupLanguageSwitcher();
    }

    /**
     * Load translation file for a language
     */
    async loadLanguage(lang) {
        try {
            const response = await fetch(`/lang/${lang}.json`);
            if (!response.ok) {
                throw new Error(`Failed to load language: ${lang}`);
            }
            this.translations = await response.json();
            this.currentLang = lang;
            localStorage.setItem('preferredLanguage', lang);
        } catch (error) {
            console.error('Error loading language:', error);
            // Fallback to French if language fails to load
            if (lang !== 'fr') {
                await this.loadLanguage('fr');
            }
        }
    }

    /**
     * Switch to a different language
     */
    async switchLanguage(lang) {
        if (!this.supportedLanguages.includes(lang)) {
            console.error('Unsupported language:', lang);
            return;
        }

        await this.loadLanguage(lang);
        this.updateLanguageButtons();
        this.translatePage();
    }

    /**
     * Update language button active states
     */
    updateLanguageButtons() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.lang === this.currentLang) {
                btn.classList.add('active');
            }
        });
    }

    /**
     * Translate all elements on the page
     */
    translatePage() {
        // Translate elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.dataset.i18n;
            const translation = this.getTranslation(key);

            if (translation) {
                element.textContent = translation;
            }
        });

        // Translate elements with data-i18n-html attribute (allows HTML content)
        document.querySelectorAll('[data-i18n-html]').forEach(element => {
            const key = element.dataset.i18nHtml;
            const translation = this.getTranslation(key);

            if (translation) {
                element.innerHTML = translation;
            }
        });

        // Update document title
        const titleKey = document.documentElement.dataset.i18nTitle;
        if (titleKey) {
            const translation = this.getTranslation(titleKey);
            if (translation) {
                document.title = translation;
            }
        }
    }

    /**
     * Get translation by dot-notation key (e.g., "hero.title")
     */
    getTranslation(key) {
        const keys = key.split('.');
        let value = this.translations;

        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                console.warn(`Translation not found for key: ${key}`);
                return null;
            }
        }

        return value;
    }

    /**
     * Set up click handlers for language switcher buttons
     */
    setupLanguageSwitcher() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                const lang = btn.dataset.lang;
                await this.switchLanguage(lang);
            });
        });
    }

    /**
     * Get current language code
     */
    getCurrentLanguage() {
        return this.currentLang;
    }
}

// Initialize i18n when DOM is loaded
const i18n = new I18n();

document.addEventListener('DOMContentLoaded', () => {
    i18n.init();
});

// Export for use in other scripts if needed
window.i18n = i18n;
