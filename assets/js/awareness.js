// Awareness Campaign JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('awarenessForm');
    if (form) {
        form.addEventListener('submit', handleAddCampaign);
    }
    renderCampaignsList();
});

function handleAddCampaign(e) {
    e.preventDefault();
    
    const data = getProjectData();
    
    const campaign = {
        id: generateId(),
        title: document.getElementById('campTitle').value,
        type: document.getElementById('campType').value,
        date: document.getElementById('campDate').value,
        location: document.getElementById('campLocation').value,
        reach: document.getElementById('campReach').value,
        topic: document.getElementById('campTopic').value,
        objective: document.getElementById('campObjective').value,
        description: document.getElementById('campDescription').value,
        createdAt: new Date().toISOString()
    };
    
    data.awareness.push(campaign);
    saveProjectData(data);
    
    showNotification(`Campaign "${campaign.title}" created successfully!`, 'success');
    document.getElementById('awarenessForm').reset();
    renderCampaignsList();
}

function renderCampaignsList() {
    const data = getProjectData();
    const container = document.getElementById('campaignsList');
    
    if (!data.awareness || data.awareness.length === 0) {
        container.innerHTML = '<p class="no-data">No campaigns created yet.</p>';
        return;
    }
    
    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Campaign Title</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Location</th>
                    <th>Expected Reach</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    data.awareness.forEach(campaign => {
        html += `
            <tr>
                <td>${campaign.title}</td>
                <td>${capitalize(campaign.type)}</td>
                <td>${formatDate(campaign.date)}</td>
                <td>${campaign.location}</td>
                <td>${campaign.reach} people</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-view" onclick="viewCampaign('${campaign.id}')">View</button>
                        <button class="btn-edit" onclick="editCampaign('${campaign.id}')">Edit</button>
                        <button class="btn-delete" onclick="deleteCampaign('${campaign.id}')">Delete</button>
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

function viewCampaign(id) {
    const data = getProjectData();
    const campaign = data.awareness.find(c => c.id === id);
    
    if (!campaign) return;
    
    const details = `
        <strong>Title:</strong> ${campaign.title}<br>
        <strong>Type:</strong> ${capitalize(campaign.type)}<br>
        <strong>Date:</strong> ${formatDate(campaign.date)}<br>
        <strong>Location:</strong> ${campaign.location}<br>
        <strong>Expected Reach:</strong> ${campaign.reach} people<br>
        <strong>Topic:</strong> ${campaign.topic || 'Not specified'}<br>
        <hr>
        <strong>Objective:</strong><br>${campaign.objective}<br><br>
        <strong>Description:</strong><br>${campaign.description || 'None provided'}
    `;
    
    showModal('Campaign Details', details);
}

function editCampaign(id) {
    const data = getProjectData();
    const campaign = data.awareness.find(c => c.id === id);
    
    if (!campaign) return;
    
    document.getElementById('campTitle').value = campaign.title;
    document.getElementById('campType').value = campaign.type;
    document.getElementById('campDate').value = campaign.date;
    document.getElementById('campLocation').value = campaign.location;
    document.getElementById('campReach').value = campaign.reach;
    document.getElementById('campTopic').value = campaign.topic;
    document.getElementById('campObjective').value = campaign.objective;
    document.getElementById('campDescription').value = campaign.description;
    
    const form = document.getElementById('awarenessForm');
    form.onsubmit = function(e) {
        e.preventDefault();
        
        campaign.title = document.getElementById('campTitle').value;
        campaign.type = document.getElementById('campType').value;
        campaign.date = document.getElementById('campDate').value;
        campaign.location = document.getElementById('campLocation').value;
        campaign.reach = document.getElementById('campReach').value;
        campaign.topic = document.getElementById('campTopic').value;
        campaign.objective = document.getElementById('campObjective').value;
        campaign.description = document.getElementById('campDescription').value;
        
        saveProjectData(data);
        showNotification('Campaign updated successfully!', 'success');
        form.reset();
        form.onsubmit = handleAddCampaign;
        renderCampaignsList();
    };
    
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

function deleteCampaign(id) {
    if (confirm('Are you sure you want to delete this campaign?')) {
        const data = getProjectData();
        data.awareness = data.awareness.filter(c => c.id !== id);
        saveProjectData(data);
        showNotification('Campaign deleted successfully!', 'success');
        renderCampaignsList();
    }
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).replace(/_/g, ' ');
}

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
