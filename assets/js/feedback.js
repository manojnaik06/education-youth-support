// Feedback Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('feedbackForm');
    if (form) {
        form.addEventListener('submit', handleAddFeedback);
    }
    renderFeedbackList();
});

function handleAddFeedback(e) {
    e.preventDefault();
    
    const data = getProjectData();
    
    const feedback = {
        id: generateId(),
        session: document.getElementById('feedbackSession').value,
        date: document.getElementById('feedbackDate').value,
        attendance: document.getElementById('feedbackAttendance').value,
        venue: document.getElementById('feedbackVenue').value,
        description: document.getElementById('feedbackDescription').value,
        outcome: document.getElementById('feedbackOutcome').value,
        challenges: document.getElementById('feedbackChallenges').value,
        recommendations: document.getElementById('feedbackRecommendations').value,
        submittedAt: new Date().toISOString()
    };
    
    data.feedback.push(feedback);
    saveProjectData(data);
    
    showNotification('Feedback submitted successfully!', 'success');
    document.getElementById('feedbackForm').reset();
    renderFeedbackList();
}

function renderFeedbackList() {
    const data = getProjectData();
    const container = document.getElementById('feedbackList');
    
    if (!data.feedback || data.feedback.length === 0) {
        container.innerHTML = '<p class="no-data">No feedback records yet.</p>';
        return;
    }
    
    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Session</th>
                    <th>Date</th>
                    <th>Attendees</th>
                    <th>Venue</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    data.feedback.forEach(fb => {
        html += `
            <tr>
                <td>${fb.session}</td>
                <td>${formatDate(fb.date)}</td>
                <td>${fb.attendance}</td>
                <td>${fb.venue || 'N/A'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-view" onclick="viewFeedback('${fb.id}')">View</button>
                        <button class="btn-edit" onclick="editFeedback('${fb.id}')">Edit</button>
                        <button class="btn-delete" onclick="deleteFeedback('${fb.id}')">Delete</button>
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

function viewFeedback(id) {
    const data = getProjectData();
    const fb = data.feedback.find(f => f.id === id);
    
    if (!fb) return;
    
    const details = `
        <strong>Session:</strong> ${fb.session}<br>
        <strong>Date:</strong> ${formatDate(fb.date)}<br>
        <strong>Venue:</strong> ${fb.venue || 'N/A'}<br>
        <strong>Attendees:</strong> ${fb.attendance}<br>
        <hr>
        <strong>Description:</strong><br>${fb.description}<br><br>
        <strong>Key Outcomes:</strong><br>${fb.outcome}<br><br>
        <strong>Challenges:</strong><br>${fb.challenges || 'None mentioned'}<br><br>
        <strong>Recommendations:</strong><br>${fb.recommendations || 'None provided'}
    `;
    
    showModal('Feedback Details', details);
}

function editFeedback(id) {
    const data = getProjectData();
    const fb = data.feedback.find(f => f.id === id);
    
    if (!fb) return;
    
    document.getElementById('feedbackSession').value = fb.session;
    document.getElementById('feedbackDate').value = fb.date;
    document.getElementById('feedbackAttendance').value = fb.attendance;
    document.getElementById('feedbackVenue').value = fb.venue;
    document.getElementById('feedbackDescription').value = fb.description;
    document.getElementById('feedbackOutcome').value = fb.outcome;
    document.getElementById('feedbackChallenges').value = fb.challenges;
    document.getElementById('feedbackRecommendations').value = fb.recommendations;
    
    const form = document.getElementById('feedbackForm');
    form.onsubmit = function(e) {
        e.preventDefault();
        
        fb.session = document.getElementById('feedbackSession').value;
        fb.date = document.getElementById('feedbackDate').value;
        fb.attendance = document.getElementById('feedbackAttendance').value;
        fb.venue = document.getElementById('feedbackVenue').value;
        fb.description = document.getElementById('feedbackDescription').value;
        fb.outcome = document.getElementById('feedbackOutcome').value;
        fb.challenges = document.getElementById('feedbackChallenges').value;
        fb.recommendations = document.getElementById('feedbackRecommendations').value;
        
        saveProjectData(data);
        showNotification('Feedback updated successfully!', 'success');
        form.reset();
        form.onsubmit = handleAddFeedback;
        renderFeedbackList();
    };
    
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

function deleteFeedback(id) {
    if (confirm('Are you sure you want to delete this feedback?')) {
        const data = getProjectData();
        data.feedback = data.feedback.filter(f => f.id !== id);
        saveProjectData(data);
        showNotification('Feedback deleted successfully!', 'success');
        renderFeedbackList();
    }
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
