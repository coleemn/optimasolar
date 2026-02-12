document.addEventListener('DOMContentLoaded', () => {
    const logos = document.querySelectorAll('.logo');

    logos.forEach(logo => {
        // Replace text content with SVG + Text structure
        logo.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--secondary-color);">
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M12 2v2"></path>
                    <path d="M12 20v2"></path>
                    <path d="m4.93 4.93 1.41 1.41"></path>
                    <path d="m17.66 17.66 1.41 1.41"></path>
                    <path d="M2 12h2"></path>
                    <path d="M20 12h2"></path>
                    <path d="m6.34 17.66-1.41 1.41"></path>
                    <path d="m19.07 4.93-1.41 1.41"></path>
                </svg>
                <span style="font-weight: 800; letter-spacing: -0.5px; color: var(--primary-color);">Optima<span style="color: var(--secondary-color);">Solar</span></span>
            </div>
        `;
    });
});
