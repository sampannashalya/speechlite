// SpeechLite Single Page Application
class SpeechLiteApp {
    constructor() {
        this.currentPage = 'home';
        this.initialized = false;
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupEventListeners();
        this.initialized = true;
        console.log('SpeechLite App initialized');
    }

    setupNavigation() {
        // Handle browser back/forward buttons
        window.addEventListener('popstate', (event) => {
            const page = event.state?.page || 'home';
            this.showPage(page, false);
        });

        // Set initial page
        const hash = window.location.hash.substring(1);
        if (hash) {
            this.showPage(hash, false);
        }
    }

    setupEventListeners() {
        // Global event listeners
        document.addEventListener('click', (event) => {
            // Handle navigation links
            if (event.target.matches('[data-page]')) {
                event.preventDefault();
                const page = event.target.getAttribute('data-page');
                this.showPage(page);
            }
        });
    }

    showPage(pageId, updateHistory = true) {
        // Hide all pages
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));
        
        // Show selected page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageId;
            
            // Load page content if not already loaded
            this.loadPageContent(pageId);
        }
        
        // Update active nav link
        this.updateActiveNavLink(pageId);
        
        // Update browser history
        if (updateHistory) {
            history.pushState({ page: pageId }, '', `#${pageId}`);
        }
        
        // Close mobile menu
        this.closeMobileMenu();
    }

    loadPageContent(pageId) {
        const contentDiv = document.getElementById(pageId + '-content');
        
        if (contentDiv && !contentDiv.innerHTML) {
            switch(pageId) {
                case 'workspace':
                    this.loadWorkspace();
                    break;
                case 'scraper':
                    this.loadScraper();
                    break;
                case 'test':
                    this.loadTest();
                    break;
            }
        }
    }

    async loadWorkspace() {
        try {
            const response = await fetch('work.html');
            const html = await response.text();
            
            // Extract only the body content
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const bodyContent = doc.body.innerHTML;
            
            document.getElementById('workspace-content').innerHTML = bodyContent;
            
            // Re-initialize workspace scripts
            this.initializeWorkspace();
        } catch (error) {
            console.error('Error loading workspace:', error);
            document.getElementById('workspace-content').innerHTML = 
                '<div style="padding: 40px; text-align: center;"><h2>Error loading workspace</h2><p>Please try again later.</p></div>';
        }
    }

    async loadScraper() {
        try {
            const response = await fetch('glasp-scraper.html');
            const html = await response.text();
            
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const bodyContent = doc.body.innerHTML;
            
            document.getElementById('scraper-content').innerHTML = bodyContent;
        } catch (error) {
            console.error('Error loading scraper:', error);
            document.getElementById('scraper-content').innerHTML = 
                '<div style="padding: 40px; text-align: center;"><h2>Error loading scraper</h2><p>Please try again later.</p></div>';
        }
    }

    async loadTest() {
        try {
            const response = await fetch('test-glasp-api.html');
            const html = await response.text();
            
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const bodyContent = doc.body.innerHTML;
            
            document.getElementById('test-content').innerHTML = bodyContent;
        } catch (error) {
            console.error('Error loading test page:', error);
            document.getElementById('test-content').innerHTML = 
                '<div style="padding: 40px; text-align: center;"><h2>Error loading test page</h2><p>Please try again later.</p></div>';
        }
    }


    initializeWorkspace() {
        // Re-initialize workspace functionality
        console.log('Initializing workspace...');
        
        // Re-run any scripts that were in work.html
        // This is a simplified version - in a real app, you'd want to properly manage script execution
        setTimeout(() => {
            if (typeof initializeWorkspaceScripts === 'function') {
                initializeWorkspaceScripts();
            }
        }, 100);
    }

    updateActiveNavLink(pageId) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });
    }

    toggleMobileMenu() {
        const navMenu = document.getElementById('navMenu');
        navMenu.classList.toggle('active');
    }

    closeMobileMenu() {
        const navMenu = document.getElementById('navMenu');
        navMenu.classList.remove('active');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.speechLiteApp = new SpeechLiteApp();
});

// Global functions for backward compatibility
function showPage(pageId) {
    if (window.speechLiteApp) {
        window.speechLiteApp.showPage(pageId);
    }
}

function toggleMobileMenu() {
    if (window.speechLiteApp) {
        window.speechLiteApp.toggleMobileMenu();
    }
}

function closeMobileMenu() {
    if (window.speechLiteApp) {
        window.speechLiteApp.closeMobileMenu();
    }
}
