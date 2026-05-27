// Main JavaScript file for common functionality

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Application loaded');
    setActiveNavigation();
    initializeData();
});

// Set active navigation based on current page
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if (currentPage === '' && href === '#') {
            link.classList.add('active');
        } else if (href.includes(currentPage)) {
            link.classList.add('active');
        }
    });
}

// Initialize data from localStorage
function initializeData() {
    if (!localStorage.getItem('projectData')) {
        localStorage.setItem('projectData', JSON.stringify({
            volunteers: [],
            sessions: [],
            permissions: [],
            feedback: [],
            safetyTopics: [],
            awareness: [],
            reports: []
        }));
    }
}

// Get project data
function getProjectData() {
    return JSON.parse(localStorage.getItem('projectData') || '{}');
}

// Save project data
function saveProjectData(data) {
    localStorage.setItem('projectData', JSON.stringify(data));
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-in-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Utility function to format date
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Utility function to generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
