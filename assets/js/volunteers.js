// Volunteers Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('volunteerForm');
    if (form) {
        form.addEventListener('submit', handleAddVolunteer);
    }
    renderVolunteersList();
});

// Handle adding new volunteer
function handleAddVolunteer(e) {
    e.preventDefault();
    
    const data = getProjectData();
    
    const volunteer = {
        id: generateId(),
        name: document.getElementById('volunteerName').value,
        email: document.getElementById('volunteerEmail').value,
        phone: document.getElementById('volunteerPhone').value,
        skills: document.getElementById('volunteerSkills').value,
        school: document.getElementById('volunteerSchool').value,
        status: document.getElementById('volunteerStatus').value,
        notes: document.getElementById('volunteerNotes').value,
        dateAdded: new Date().toISOString()
    };
    
    data.volunteers.push(volunteer);
    saveProjectData(data);
    
    showNotification(`Volunteer ${volunteer.name} registered successfully!`, 'success');
    document.getElementById('volunteerForm').reset();
    renderVolunteersList();
}

// Render volunteers list
function renderVolunteersList() {
    const data = getProjectData();
    const container = document.getElementById('volunteersList');
    
    if (!data.volunteers || data.volunteers.length === 0) {
        container.innerHTML = '<p class="no-data">No volunteers registered yet. Add one above!</p>';
        return;
    }
    
    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>School/NGO</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    data.volunteers.forEach(volunteer => {
        const statusClass = `status-${volunteer.status}`;
        html += `
            <tr>
                <td>${volunteer.name}</td>
                <td>${volunteer.email}</td>
                <td>${volunteer.phone}</td>
                <td>${volunteer.school || 'Not Assigned'}</td>
                <td><span class="status-badge ${statusClass}">${capitalize(volunteer.status)}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-view" onclick="viewVolunteer('${volunteer.id}')">View</button>
                        <button class="btn-edit" onclick="editVolunteer('${volunteer.id}')">Edit</button>
                        <button class="btn-delete" onclick="deleteVolunteer('${volunteer.id}')">Delete</button>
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

// View volunteer details
function viewVolunteer(id) {
    const data = getProjectData();
    const volunteer = data.volunteers.find(v => v.id === id);
    
    if (!volunteer) return;
    
    const details = `
        <strong>Name:</strong> ${volunteer.name}<br>
        <strong>Email:</strong> ${volunteer.email}<br>
        <strong>Phone:</strong> ${volunteer.phone}<br>
        <strong>Skills:</strong> ${volunteer.skills}<br>
        <strong>School/NGO:</strong> ${volunteer.school || 'Not Assigned'}<br>
        <strong>Status:</strong> ${capitalize(volunteer.status)}<br>
        <strong>Notes:</strong> ${volunteer.notes || 'None'}<br>
        <strong>Date Added:</strong> ${formatDate(volunteer.dateAdded)}
    `;
    
    showModal('Volunteer Details', details);
}

// Edit volunteer
function editVolunteer(id) {
    const data = getProjectData();
    const volunteer = data.volunteers.find(v => v.id === id);
    
    if (!volunteer) return;
    
    // Populate form with volunteer data
    document.getElementById('volunteerName').value = volunteer.name;
    document.getElementById('volunteerEmail').value = volunteer.email;
    document.getElementById('volunteerPhone').value = volunteer.phone;
    document.getElementById('volunteerSkills').value = volunteer.skills;
    document.getElementById('volunteerSchool').value = volunteer.school;
    document.getElementById('volunteerStatus').value = volunteer.status;
    document.getElementById('volunteerNotes').value = volunteer.notes;
    
    // Change form submission to update instead
    const form = document.getElementById('volunteerForm');
    const oldHandler = form.onsubmit;
    
    form.onsubmit = function(e) {
        e.preventDefault();
        
        volunteer.name = document.getElementById('volunteerName').value;
        volunteer.email = document.getElementById('volunteerEmail').value;
        volunteer.phone = document.getElementById('volunteerPhone').value;
        volunteer.skills = document.getElementById('volunteerSkills').value;
        volunteer.school = document.getElementById('volunteerSchool').value;
        volunteer.status = document.getElementById('volunteerStatus').value;
        volunteer.notes = document.getElementById('volunteerNotes').value;
        
        saveProjectData(data);
        showNotification('Volunteer updated successfully!', 'success');
        form.reset();
        form.onsubmit = handleAddVolunteer;
        renderVolunteersList();
    };
    
    // Scroll to form
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

// Delete volunteer
function deleteVolunteer(id) {
    if (confirm('Are you sure you want to delete this volunteer?')) {
        const data = getProjectData();
        data.volunteers = data.volunteers.filter(v => v.id !== id);
        saveProjectData(data);
        showNotification('Volunteer deleted successfully!', 'success');
        renderVolunteersList();
    }
}

// Helper function to capitalize
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).replace('_', ' ');
}

// Show modal (simple implementation)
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
