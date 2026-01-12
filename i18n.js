// Basic i18n Logic
document.addEventListener('DOMContentLoaded', () => {
    let currentLang = localStorage.getItem('tessen_lang') || 'en';

    // Elements for the custom dropdown
    const langToggle = document.getElementById('lang-toggle');
    const langMenu = document.getElementById('lang-menu');
    const langOptions = document.querySelectorAll('.lang-option');

    // Init function
    function init() {
        applyLanguage(currentLang);
        updateToggleIcon(currentLang);
    }

    // Toggle Dropdown
    if (langToggle && langMenu) {
        langToggle.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent document click from closing immediately
            langMenu.classList.toggle('hidden');
        });
    }

    // Close Dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (langMenu && !langMenu.classList.contains('hidden') && !langToggle.contains(e.target)) {
            langMenu.classList.add('hidden');
        }
    });

    // Handle Option Click
    langOptions.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            if (lang) {
                currentLang = lang;
                localStorage.setItem('tessen_lang', currentLang);
                applyLanguage(currentLang);
                updateToggleIcon(currentLang);
                if (langMenu) langMenu.classList.add('hidden'); // Close menu
            }
        });
    });

    function updateToggleIcon(lang) {
        const flags = {
            'en': '🇺🇸',
            'pt': '🇧🇷',
            'es': '🇪🇸',
            'it': '🇮🇹',
            'fr': '🇫🇷'
        };
        if (langToggle) {
            langToggle.innerHTML = flags[lang] || '🇺🇸';
        }
    }

    function applyLanguage(lang) {
        const data = translations[lang];
        if (!data) return;

        // Update all elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (data[key]) {
                if (data[key].includes('<')) {
                    el.innerHTML = data[key];
                } else {
                    el.textContent = data[key];
                }
            }
        });
        document.documentElement.lang = lang;
    }

    // Run init
    init();
});
