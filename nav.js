// nav.js - Injects navigation to keep code DRY across multiple pages
document.addEventListener('DOMContentLoaded', () => {
    const navHTML = `
        <nav class="navbar">
            <div class="container nav-container">
                <a href="index.html" class="logo">Henry<span class="text-gradient">He</span></a>
                <ul class="nav-links">
                    <li><a href="index.html" class="${window.location.pathname.endsWith('index.html') || window.location.pathname === '/' ? 'active' : ''}">Home</a></li>
                    <li><a href="about.html" class="${window.location.pathname.includes('about.html') ? 'active' : ''}">About</a></li>
                    <li><a href="education.html" class="${window.location.pathname.includes('education.html') ? 'active' : ''}">Education</a></li>
                    <li><a href="awards.html" class="${window.location.pathname.includes('awards.html') ? 'active' : ''}">Awards</a></li>
                    <li><a href="goals.html" class="${window.location.pathname.includes('goals.html') ? 'active' : ''}">Goals</a></li>
                    <li><a href="contact.html" class="${window.location.pathname.includes('contact.html') ? 'active' : ''}">Contact</a></li>
                </ul>
                <button class="mobile-nav-toggle">☰</button>
            </div>
        </nav>
        <div class="bg-glow"></div>
        <div class="bg-glow-2"></div>
    `;

    const navPlaceholder = document.getElementById('nav-placeholder');
    if (navPlaceholder) {
        navPlaceholder.innerHTML = navHTML;
    }
});
