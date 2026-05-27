// Permissions Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('permissionForm');
    if (form) {
        form.addEventListener('submit', handleAddPermission);
    }
    renderPermissionsList();
});

// Handle adding permission request
function handleAddPermission(e) {
    e.preventDefault();
    
    const data = getProjectData();
    
    const permission = {
        id: generateId(),
        schoolName: document.getElementById('permSchoolName').value,
        contactPerson: document.getElementById('permContactPerson').value,
        contactEmail: document.getElementById('permContactEmail').value,
        contactPhone: document.getElementById('permContactPhone').value,
        requestDate: document.getElementById('permDate').value,
        status: document.getElementById('permStatus').value,
        details: document.getElementById('permDetails').value,
        submittedAt: new Date().toISOString()
    };
    
    data.permissions.push(permission);
    saveProjectData(data);
    
    showNotification(`Permission request for ${permission.schoolName} submitted!`, 'success');
    document.getElementById('permissionForm').reset();
    renderPermissionsList();
}

// Render permissions list
function renderPermissionsList() {
    const data = getProjectData();
    const container = document.getElementById('permissionsList');
    
    if (!data.permissions || data.permissions.length === 0) {
        container.innerHTML = '<p class="no-data">No permission requests yet.</p>';
        return;
    }
    
    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>School/NGO</th>
                    <th>Contact Person</th>
                    <th>Request Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    data.permissions.forEach(permission => {
        const statusClass = `status-${permission.status}`;
        html += `
            <tr>
                <td>${permission.schoolName}</td>
                <td>${permission.contactPerson}</td>
                <td>${formatDate(permission.requestDate)}</td>
                <td><span class="status-badge ${statusClass}">${capitalize(permission.status)}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-view" onclick="viewPermission('${permission.id}')">View</button>
                        <button class="btn-edit" onclick="editPermission('${permission.id}')">Edit</button>
                        <button class="btn-delete" onclick="deletePermission('${permission.id}')">Delete</button>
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

// View permission details
function viewPermission(id) {
    const data = getProjectData();
    const permission = data.permissions.find(p => p.id === id);
    
    if (!permission) return;
    
    const details = `
        <strong>School/NGO:</strong> ${permission.schoolName}<br>
        <strong>Contact Person:</strong> ${permission.contactPerson}<br>
        <strong>Email:</strong> ${permission.contactEmail}<br>
        <strong>Phone:</strong> ${permission.contactPhone}<br>
        <strong>Request Date:</strong> ${formatDate(permission.requestDate)}<br>
        <strong>Status:</strong> ${capitalize(permission.status)}<br>
        <strong>Details:</strong> ${permission.details || 'None'}<br>
        <strong>Submitted:</strong> ${formatDate(permission.submittedAt)}
    `;
    
    showModal('Permission Details', details);
}

// Edit permission
function editPermission(id) {
    const data = getProjectData();
    const permission = data.permissions.find(p => p.id === id);
    
    if (!permission) return;
    
    document.getElementById('permSchoolName').value = permission.schoolName;
    document.getElementById('permContactPerson').value = permission.contactPerson;
    document.getElementById('permContactEmail').value = permission.contactEmail;
    document.getElementById('permContactPhone').value = permission.contactPhone;
    document.getElementById('permDate').value = permission.requestDate;
    document.getElementById('permStatus').value = permission.status;
    document.getElementById('permDetails').value = permission.details;
    
    const form = document.getElementById('permissionForm');
    
    form.onsubmit = function(e) {
        e.preventDefault();
        
        permission.schoolName = document.getElementById('permSchoolName').value;
        permission.contactPerson = document.getElementById('permContactPerson').value;
        permission.contactEmail = document.getElementById('permContactEmail').value;
        permission.contactPhone = document.getElementById('permContactPhone').value;
        permission.requestDate = document.getElementById('permDate').value;
        permission.status = document.getElementById('permStatus').value;
        permission.details = document.getElementById('permDetails').value;
        
        saveProjectData(data);
        showNotification('Permission updated successfully!', 'success');
        form.reset();
        form.onsubmit = handleAddPermission;
        renderPermissionsList();
    };
    
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

// Delete permission
function deletePermission(id) {
    if (confirm('Are you sure you want to delete this permission request?')) {
        const data = getProjectData();
        data.permissions = data.permissions.filter(p => p.id !== id);
        saveProjectData(data);
        showNotification('Permission deleted successfully!', 'success');
        renderPermissionsList();
    }
}

// Helper function to capitalize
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
