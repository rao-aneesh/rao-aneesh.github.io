(function () {
    // Determine saved theme or default to 'dark'
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    function updateToggleButton(btn) {
        if (!btn) return;
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        if (currentTheme === 'dark') {
            btn.innerHTML = '☀️ Light Mode';
            btn.setAttribute('aria-label', 'Switch to Light Mode');
        } else {
            btn.innerHTML = '🌙 Dark Mode';
            btn.setAttribute('aria-label', 'Switch to Dark Mode');
        }
    }

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        const btn = document.getElementById('theme-toggle');
        updateToggleButton(btn);
    }

    window.toggleTheme = toggleTheme;

    document.addEventListener('DOMContentLoaded', () => {
        const btn = document.getElementById('theme-toggle');
        if (btn) {
            updateToggleButton(btn);
            btn.addEventListener('click', toggleTheme);
        }
    });
})();
