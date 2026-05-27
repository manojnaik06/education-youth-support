// Safety Topics JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('safetyForm');
    if (form) {
        form.addEventListener('submit', handleAddTopic);
    }
    renderTopicsList();
});

function handleAddTopic(e) {
    e.preventDefault();
    
    const data = getProjectData();
    
    const topic = {
        id: generateId(),
        title: document.getElementById('topicTitle').value,
        category: document.getElementById('topicCategory').value,
        targetAge: document.getElementById('topicTargetAge').value,
        difficulty: document.getElementById('topicDifficulty').value,
        content: document.getElementById('topicContent').value,
        resources: document.getElementById('topicResources').value,
        createdAt: new Date().toISOString()
    };
    
    data.safetyTopics.push(topic);
    saveProjectData(data);
    
    showNotification(`Topic "${topic.title}" created successfully!`, 'success');
    document.getElementById('safetyForm').reset();
    renderTopicsList();
}

function renderTopicsList() {
    const data = getProjectData();
    const container = document.getElementById('topicsList');
    
    if (!data.safetyTopics || data.safetyTopics.length === 0) {
        container.innerHTML = '<p class="no-data">No safety topics created yet.</p>';
        return;
    }
    
    let html = '<div class="topics-grid">';
    
    data.safetyTopics.forEach(topic => {
        html += `
            <div class="topic-card">
                <div class="topic-header">
                    <h3>${topic.title}</h3>
                    <span class="category-badge">${capitalize(topic.category)}</span>
                </div>
                <div class="topic-body">
                    <p><strong>Target Age:</strong> ${topic.targetAge}</p>
                    <p><strong>Difficulty:</strong> ${topic.difficulty || 'Not specified'}</p>
                    <p class="topic-excerpt">${topic.content.substring(0, 100)}...</p>
                </div>
                <div class="topic-footer">
                    <button class="btn-view" onclick="viewTopic('${topic.id}')">View</button>
                    <button class="btn-edit" onclick="editTopic('${topic.id}')">Edit</button>
                    <button class="btn-delete" onclick="deleteTopic('${topic.id}')">Delete</button>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

function viewTopic(id) {
    const data = getProjectData();
    const topic = data.safetyTopics.find(t => t.id === id);
    
    if (!topic) return;
    
    const details = `
        <strong>Title:</strong> ${topic.title}<br>
        <strong>Category:</strong> ${capitalize(topic.category)}<br>
        <strong>Target Age:</strong> ${topic.targetAge}<br>
        <strong>Difficulty:</strong> ${topic.difficulty || 'Not specified'}<br>
        <hr>
        <strong>Content:</strong><br>${topic.content}<br><br>
        <strong>Resources:</strong><br>${topic.resources || 'None provided'}
    `;
    
    showModal('Topic Details', details);
}

function editTopic(id) {
    const data = getProjectData();
    const topic = data.safetyTopics.find(t => t.id === id);
    
    if (!topic) return;
    
    document.getElementById('topicTitle').value = topic.title;
    document.getElementById('topicCategory').value = topic.category;
    document.getElementById('topicTargetAge').value = topic.targetAge;
    document.getElementById('topicDifficulty').value = topic.difficulty;
    document.getElementById('topicContent').value = topic.content;
    document.getElementById('topicResources').value = topic.resources;
    
    const form = document.getElementById('safetyForm');
    form.onsubmit = function(e) {
        e.preventDefault();
        
        topic.title = document.getElementById('topicTitle').value;
        topic.category = document.getElementById('topicCategory').value;
        topic.targetAge = document.getElementById('topicTargetAge').value;
        topic.difficulty = document.getElementById('topicDifficulty').value;
        topic.content = document.getElementById('topicContent').value;
        topic.resources = document.getElementById('topicResources').value;
        
        saveProjectData(data);
        showNotification('Topic updated successfully!', 'success');
        form.reset();
        form.onsubmit = handleAddTopic;
        renderTopicsList();
    };
    
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

function deleteTopic(id) {
    if (confirm('Are you sure you want to delete this topic?')) {
        const data = getProjectData();
        data.safetyTopics = data.safetyTopics.filter(t => t.id !== id);
        saveProjectData(data);
        showNotification('Topic deleted successfully!', 'success');
        renderTopicsList();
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
