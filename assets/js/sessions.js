// Sessions Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('sessionForm');
    if (form) {
        form.addEventListener('submit', handleAddSession);
    }
    renderSessionsList();
});

// Handle adding session
function handleAddSession(e) {
    e.preventDefault();
    
    const data = getProjectData();
    
    const session = {
        id: generateId(),
        title: document.getElementById('sessionTitle').value,
        type: document.getElementById('sessionType').value,
        date: document.getElementById('sessionDate').value,
        time: document.getElementById('sessionTime').value,
        duration: document.getElementById('sessionDuration').value,
        venue: document.getElementById('sessionVenue').value,
        volunteer: document.getElementById('sessionVolunteer').value,
        capacity: document.getElementById('sessionCapacity').value,
        description: document.getElementById('sessionDescription').value,
        createdAt: new Date().toISOString(),
        status: 'scheduled'
    };
    
    data.sessions.push(session);
    saveProjectData(data);
    
    showNotification(`Session "${session.title}" scheduled successfully!`, 'success');
    document.getElementById('sessionForm').reset();
    renderSessionsList();
}

// Render sessions list
function renderSessionsList() {
    const data = getProjectData();
    const container = document.getElementById('sessionsList');
    
    if (!data.sessions || data.sessions.length === 0) {
        container.innerHTML = '<p class="no-data">No sessions scheduled yet.</p>';
        return;
    }
    
    // Sort by date
    const sorted = [...data.sessions].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Type</th>
                    <th>Date & Time</th>
                    <th>Venue</th>
                    <th>Volunteer</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    sorted.forEach(session => {
        const dateTime = `${formatDate(session.date)} ${session.time}`;
        html += `
            <tr>
                <td>${session.title}</td>
                <td>${capitalize(session.type)}</td>
                <td>${dateTime}</td>
                <td>${session.venue}</td>
                <td>${session.volunteer || 'Unassigned'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-view" onclick="viewSession('${session.id}')">View</button>
                        <button class="btn-edit" onclick="editSession('${session.id}')">Edit</button>
                        <button class="btn-delete" onclick="deleteSession('${session.id}')">Delete</button>
                    </div>
                </td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    container.innerHTML = html;
}

// View session details
function viewSession(id) {
    const data = getProjectData();
    const session = data.sessions.find(s => s.id === id);
    
    if (!session) return;
    
    const details = `
        <strong>Title:</strong> ${session.title}<br>
        <strong>Type:</strong> ${capitalize(session.type)}<br>
        <strong>Date:</strong> ${formatDate(session.date)}<br>
        <strong>Time:</strong> ${session.time}<br>
        <strong>Duration:</strong> ${session.duration} minutes<br>
        <strong>Venue:</strong> ${session.venue}<br>
        <strong>Volunteer:</strong> ${session.volunteer || 'Unassigned'}<br>
        <strong>Expected Participants:</strong> ${session.capacity || 'Not specified'}<br>
        <strong>Description:</strong> ${session.description || 'None'}
    `;
    
    showModal('Session Details', details);
}

// Edit session
function editSession(id) {
    const data = getProjectData();
    const session = data.sessions.find(s => s.id === id);
    
    if (!session) return;
    
    document.getElementById('sessionTitle').value = session.title;
    document.getElementById('sessionType').value = session.type;
    document.getElementById('sessionDate').value = session.date;
    document.getElementById('sessionTime').value = session.time;
    document.getElementById('sessionDuration').value = session.duration;
    document.getElementById('sessionVenue').value = session.venue;
    document.getElementById('sessionVolunteer').value = session.volunteer;
    document.getElementById('sessionCapacity').value = session.capacity;
    document.getElementById('sessionDescription').value = session.description;
    
    const form = document.getElementById('sessionForm');
    
    form.onsubmit = function(e) {
        e.preventDefault();
        
        session.title = document.getElementById('sessionTitle').value;
        session.type = document.getElementById('sessionType').value;
        session.date = document.getElementById('sessionDate').value;
        session.time = document.getElementById('sessionTime').value;
        session.duration = document.getElementById('sessionDuration').value;
        session.venue = document.getElementById('sessionVenue').value;
        session.volunteer = document.getElementById('sessionVolunteer').value;
        session.capacity = document.getElementById('sessionCapacity').value;
        session.description = document.getElementById('sessionDescription').value;
        
        saveProjectData(data);
        showNotification('Session updated successfully!', 'success');
        form.reset();
        form.onsubmit = handleAddSession;
        renderSessionsList();
    };
    
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

// Delete session
function deleteSession(id) {
    if (confirm('Are you sure you want to delete this session?')) {
        const data = getProjectData();
        data.sessions = data.sessions.filter(s => s.id !== id);
        saveProjectData(data);
        showNotification('Session deleted successfully!', 'success');
        renderSessionsList();
    }
}

// Helper function
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).replace(/_/g, ' ');
}

// Show modal
function showModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${title}</h2>
                <button class="close-btn" onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    document.body.appendChild(modal);
}
