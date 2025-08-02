// Theme Switcher Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check for saved theme preference or use user's system preference
    
    // Apply the saved theme
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Create and inject the theme selector UI
    createThemeSelector();
    
    // For legacy compatibility (in case old toggle still exists)
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.checked = savedTheme === 'dark';
        
        themeToggle.addEventListener('change', function(e) {
            applyTheme(e.target.checked ? 'dark' : 'light');
        });
    }
});

function createThemeSelector() {
    // Find any existing theme switch wrapper
    const existingWrapper = document.querySelector('.theme-switch-wrapper');
    
    if (existingWrapper) {
        // Replace with our new selector
        const themeSelector = document.createElement('div');
        themeSelector.className = 'theme-selector';
        themeSelector.innerHTML = `
            <button class="theme-button">
                <i class="fas fa-palette"></i>
                <span class="theme-name">Theme</span>
            </button>
            <div class="theme-dropdown">
                <div class="theme-option theme-light" data-theme="light">
                    <div class="theme-color"></div>
                    <span>Light</span>
                </div>
                <div class="theme-option theme-dark" data-theme="dark">
                    <div class="theme-color"></div>
                    <span>Dark</span>
                </div>
                <div class="theme-option theme-cosmic" data-theme="cosmic">
                    <div class="theme-color"></div>
                    <span>Cosmic Garden</span>
                </div>
            </div>
        `;
        
        existingWrapper.parentNode.replaceChild(themeSelector, existingWrapper);
        
        // Add event listeners
        const themeButton = themeSelector.querySelector('.theme-button');
        const themeDropdown = themeSelector.querySelector('.theme-dropdown');
        const themeOptions = themeSelector.querySelectorAll('.theme-option');
        
        // Toggle dropdown
        themeButton.addEventListener('click', function() {
            themeDropdown.classList.toggle('active');
        });
        
        // Hide dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!themeSelector.contains(e.target)) {
                themeDropdown.classList.remove('active');
            }
        });
        
        // Theme selection
        themeOptions.forEach(option => {
            const themeName = option.getAttribute('data-theme');
            // Mark the current theme as active
            if (themeName === getCurrentTheme()) {
                option.classList.add('active');
            }
            
            option.addEventListener('click', function() {
                applyTheme(themeName);
                themeOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                themeDropdown.classList.remove('active');
            });
        });
        
        // Update the button to show current theme
        updateThemeButtonText();
    }
}

function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
}

function updateThemeButtonText() {
    const themeNameElement = document.querySelector('.theme-button .theme-name');
    if (themeNameElement) {
        const currentTheme = getCurrentTheme();
        themeNameElement.textContent = currentTheme.charAt(0).toUpperCase() + currentTheme.slice(1);
    }
}

function applyTheme(theme) {
    // Add transition class for smooth color changes
    document.documentElement.classList.add('theme-transition');
    
    // Apply theme
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update the button text
    updateThemeButtonText();
    
    // Remove transition class after colors have changed
    window.setTimeout(function() {
        document.documentElement.classList.remove('theme-transition');
    }, 500);
}
