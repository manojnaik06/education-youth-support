// Reports Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('reportForm');
    if (form) {
        form.addEventListener('submit', handleGenerateReport);
    }
    renderReportsList();
});

function handleGenerateReport(e) {
    e.preventDefault();
    
    const data = getProjectData();
    
    const report = {
        id: generateId(),
        title: document.getElementById('reportTitle').value,
        date: document.getElementById('reportDate').value,
        period: document.getElementById('reportPeriod').value,
        author: document.getElementById('reportAuthor').value,
        summary: document.getElementById('reportExecutiveSummary').value,
        activities: document.getElementById('reportActivities').value,
        impact: document.getElementById('reportImpact').value,
        challenges: document.getElementById('reportChallenges').value,
        photos: document.getElementById('reportPhotos').value,
        recommendations: document.getElementById('reportRecommendations').value,
        generatedAt: new Date().toISOString()
    };
    
    data.reports.push(report);
    saveProjectData(data);
    
    showNotification(`Report "${report.title}" generated successfully!`, 'success');
    document.getElementById('reportForm').reset();
    renderReportsList();
}

function renderReportsList() {
    const data = getProjectData();
    const container = document.getElementById('reportsList');
    
    if (!data.reports || data.reports.length === 0) {
        container.innerHTML = '<p class="no-data">No reports generated yet.</p>';
        return;
    }
    
    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Report Title</th>
                    <th>Period</th>
                    <th>Date</th>
                    <th>Author</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    data.reports.forEach(report => {
        html += `
            <tr>
                <td>${report.title}</td>
                <td>${capitalize(report.period)}</td>
                <td>${formatDate(report.date)}</td>
                <td>${report.author || 'Not specified'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-view" onclick="viewReport('${report.id}')">View</button>
                        <button class="btn-edit" onclick="editReport('${report.id}')">Edit</button>
                        <button class="btn-delete" onclick="deleteReport('${report.id}')">Delete</button>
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

function viewReport(id) {
    const data = getProjectData();
    const report = data.reports.find(r => r.id === id);
    
    if (!report) return;
    
    const details = `
        <strong>Title:</strong> ${report.title}<br>
        <strong>Period:</strong> ${capitalize(report.period)}<br>
        <strong>Date:</strong> ${formatDate(report.date)}<br>
        <strong>Author:</strong> ${report.author || 'Not specified'}<br>
        <hr>
        <strong>Executive Summary:</strong><br>${report.summary}<br><br>
        <strong>Activities:</strong><br>${report.activities}<br><br>
        <strong>Impact & Outcomes:</strong><br>${report.impact}<br><br>
        <strong>Challenges:</strong><br>${report.challenges || 'None mentioned'}<br><br>
        <strong>Photos:</strong><br>${report.photos || 'No photos'}<br><br>
        <strong>Recommendations:</strong><br>${report.recommendations || 'None provided'}
    `;
    
    showModal('Report Details', details, 'large');
}

function editReport(id) {
    const data = getProjectData();
    const report = data.reports.find(r => r.id === id);
    
    if (!report) return;
    
    document.getElementById('reportTitle').value = report.title;
    document.getElementById('reportDate').value = report.date;
    document.getElementById('reportPeriod').value = report.period;
    document.getElementById('reportAuthor').value = report.author;
    document.getElementById('reportExecutiveSummary').value = report.summary;
    document.getElementById('reportActivities').value = report.activities;
    document.getElementById('reportImpact').value = report.impact;
    document.getElementById('reportChallenges').value = report.challenges;
    document.getElementById('reportPhotos').value = report.photos;
    document.getElementById('reportRecommendations').value = report.recommendations;
    
    const form = document.getElementById('reportForm');
    form.onsubmit = function(e) {
        e.preventDefault();
        
        report.title = document.getElementById('reportTitle').value;
        report.date = document.getElementById('reportDate').value;
        report.period = document.getElementById('reportPeriod').value;
        report.author = document.getElementById('reportAuthor').value;
        report.summary = document.getElementById('reportExecutiveSummary').value;
        report.activities = document.getElementById('reportActivities').value;
        report.impact = document.getElementById('reportImpact').value;
        report.challenges = document.getElementById('reportChallenges').value;
        report.photos = document.getElementById('reportPhotos').value;
        report.recommendations = document.getElementById('reportRecommendations').value;
        
        saveProjectData(data);
        showNotification('Report updated successfully!', 'success');
        form.reset();
        form.onsubmit = handleGenerateReport;
        renderReportsList();
    };
    
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

function deleteReport(id) {
    if (confirm('Are you sure you want to delete this report?')) {
        const data = getProjectData();
        data.reports = data.reports.filter(r => r.id !== id);
        saveProjectData(data);
        showNotification('Report deleted successfully!', 'success');
        renderReportsList();
    }
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).replace(/_/g, ' ');
}

function showModal(title, content, size = 'normal') {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    const contentClass = size === 'large' ? 'modal-content-large' : '';
    modal.innerHTML = `
        <div class="modal-content ${contentClass}">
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
