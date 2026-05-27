// Profile Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadProfile();
    updateStatistics();
    
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleUpdateProfile);
    }
    
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', handleChangePassword);
    }
});

function loadProfile() {
    const profile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    
    document.getElementById('profileName').value = profile.name || '';
    document.getElementById('profileEmail').value = profile.email || '';
    document.getElementById('profilePhone').value = profile.phone || '';
    document.getElementById('profileRole').value = profile.role || '';
    document.getElementById('profileOrganization').value = profile.organization || '';
    document.getElementById('profileLocation').value = profile.location || '';
    document.getElementById('profileBio').value = profile.bio || '';
}

function handleUpdateProfile(e) {
    e.preventDefault();
    
    const profile = {
        name: document.getElementById('profileName').value,
        email: document.getElementById('profileEmail').value,
        phone: document.getElementById('profilePhone').value,
        role: document.getElementById('profileRole').value,
        organization: document.getElementById('profileOrganization').value,
        location: document.getElementById('profileLocation').value,
        bio: document.getElementById('profileBio').value,
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('userProfile', JSON.stringify(profile));
    showNotification('Profile updated successfully!', 'success');
}

function handleChangePassword(e) {
    e.preventDefault();
    
    const current = document.getElementById('currentPassword').value;
    const newPass = document.getElementById('newPassword').value;
    const confirm = document.getElementById('confirmPassword').value;
    
    if (newPass !== confirm) {
        showNotification('New passwords do not match!', 'error');
        return;
    }
    
    if (newPass.length < 6) {
        showNotification('Password must be at least 6 characters!', 'error');
        return;
    }
    
    // In a real app, this would validate against the server
    const password = localStorage.getItem('userPassword') || '12345';
    
    if (current !== password) {
        showNotification('Current password is incorrect!', 'error');
        return;
    }
    
    localStorage.setItem('userPassword', newPass);
    document.getElementById('passwordForm').reset();
    showNotification('Password changed successfully!', 'success');
}

function updateStatistics() {
    const data = getProjectData();
    
    document.getElementById('totalVolunteers').textContent = data.volunteers ? data.volunteers.length : 0;
    document.getElementById('totalSessions').textContent = data.sessions ? data.sessions.length : 0;
    document.getElementById('totalPermissions').textContent = data.permissions ? data.permissions.filter(p => p.status === 'approved').length : 0;
    document.getElementById('totalReports').textContent = data.reports ? data.reports.length : 0;
}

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
