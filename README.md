# Education & Youth Support - Frontend Application

A comprehensive web-based project management system for organizing and tracking community education initiatives, youth support programs, and awareness campaigns.

## Project Overview

This application helps manage all aspects of the "Education & Youth Support" project following a 7-step process:

1. **Identify Volunteers** - Register and manage volunteers
2. **Get Permissions** - Track permission requests from schools/NGOs
3. **Schedule Sessions** - Organize study sessions and workshops
4. **Collect Feedback** - Record detailed feedback from sessions
5. **Safety Topics** - Create and manage safety discussion topics
6. **Awareness Campaigns** - Plan and track awareness campaigns
7. **Generate Reports** - Document activities and create comprehensive reports

## Project Structure

```
frontend/
├── index.html                 # Main dashboard
├── assets/
│   ├── css/
│   │   ├── style.css         # Global styles
│   │   ├── dashboard.css     # Dashboard-specific styles
│   │   ├── form.css          # Form and table styles
│   │   └── topics.css        # Topic card styles
│   ├── js/
│   │   ├── main.js           # Common functions and utilities
│   │   ├── volunteers.js     # Volunteer management
│   │   ├── permissions.js    # Permissions management
│   │   ├── sessions.js       # Session scheduling
│   │   ├── feedback.js       # Feedback collection
│   │   ├── safety.js         # Safety topics
│   │   ├── awareness.js      # Awareness campaigns
│   │   ├── reports.js        # Report generation
│   │   └── profile.js        # User profile
│   └── images/               # Image assets
└── pages/
    ├── volunteers.html       # Step 1 - Volunteer Management
    ├── permissions.html      # Step 2 - Permissions
    ├── sessions.html         # Step 3 - Sessions
    ├── feedback.html         # Step 4 - Feedback
    ├── safety.html          # Step 5 - Safety Topics
    ├── awareness.html       # Step 6 - Awareness
    ├── reports.html         # Step 7 - Reports
    └── profile.html         # User Profile
```

## Features

### 1. Volunteer Management
- Register new volunteers with skills and expertise
- Assign volunteers to schools/NGOs
- Track volunteer status (Active, Inactive, Pending)
- View, edit, and delete volunteer records

### 2. Permissions Management
- Submit permission requests to schools/NGOs
- Track permission approval status
- Maintain contact information
- Document permission details

### 3. Session Scheduling
- Create and schedule study sessions
- Assign volunteers to sessions
- Set venue, date, time, and duration
- Track session types (Study, Mock Test, Personal Development, Reading)

### 4. Feedback Collection
- Record detailed session feedback
- Track attendance and outcomes
- Document challenges and solutions
- Gather recommendations for improvement

### 5. Safety Topics
- Create safety discussion topics
- Categorize by topic (Cyber Safety, Physical Safety, etc.)
- Target specific age groups
- Manage difficulty levels
- Attach resources and references

### 6. Awareness Campaigns
- Plan awareness campaigns
- Track campaign type and reach
- Document objectives and descriptions
- Monitor campaign impact

### 7. Report Generation
- Create comprehensive project reports
- Include photos and documentation
- Track activities and impact
- Generate weekly/monthly/quarterly/annual reports
- Export recommendations for future initiatives

### 8. User Profile
- Manage user information
- Update role and organization
- Change password
- View project statistics dashboard

## Installation & Setup

### Requirements
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server installation needed - runs entirely in the browser

### How to Run

1. **Extract the files** to your desired location
2. **Open `index.html`** in your web browser
3. The application will load with all features ready to use

### Data Storage
- All data is stored locally in your browser's localStorage
- Data persists between sessions
- Clear browser cache to reset all data

## Usage Guide

### Dashboard (Home)
- View all 7 project steps
- Access quick statistics
- Navigate to different modules

### Adding Data
1. Click on the relevant module (Volunteers, Sessions, etc.)
2. Fill out the form with required information (marked with *)
3. Click the action button (Register, Schedule, Create, etc.)
4. Data is automatically saved

### Managing Data
- **View**: Click "View" to see detailed information in a popup
- **Edit**: Click "Edit" to modify existing records
- **Delete**: Click "Delete" to remove records (with confirmation)

### Navigation
- Use the navigation bar at the top to switch between sections
- Click the logo to return to the dashboard
- Each page has quick action links to other modules

## Key Features

### Responsive Design
- Works on desktop, tablet, and mobile devices
- Adaptive grid layout
- Touch-friendly buttons and interface

### Data Management
- Local storage (browser-based)
- No internet required after initial load
- Export data by taking screenshots or copying from tables

### User-Friendly Interface
- Clear color coding and status badges
- Intuitive form layouts
- Confirmation dialogs for destructive actions
- Success/error notifications for user feedback

### Organization
- Sort sessions by date
- Filter by status
- Categorize topics and campaigns
- Track project statistics in real-time

## Tips & Best Practices

1. **Regular Backups**: Export your data periodically
2. **Consistent Naming**: Use clear, descriptive titles for sessions and topics
3. **Detailed Feedback**: Record comprehensive feedback after each session
4. **Photo Documentation**: Always attach photos to reports
5. **Status Updates**: Keep volunteer and permission statuses current

## Color Scheme

- **Primary Blue**: #3498db - Action buttons and accents
- **Dark Blue**: #2c3e50 - Headers and text
- **Green**: #27ae60 - Success actions
- **Red**: #e74c3c - Danger/Delete actions
- **Orange**: #f39c12 - Warning actions

## Troubleshooting

### Data Not Saving
- Check if localStorage is enabled in your browser
- Clear browser cache and reload
- Try a different browser

### Can't See Data After Reload
- Your browser's private/incognito mode may not persist data
- Use regular browsing mode
- Check browser privacy settings

### Form Submission Issues
- Ensure all required fields (marked with *) are filled
- Check for proper date formats
- Verify email format

## Future Enhancements

Potential features for future versions:
- Cloud data synchronization
- PDF report export
- Email notifications
- Collaboration features
- Advanced analytics and charts
- Photo gallery with image upload
- Mobile app version

## Support & Feedback

For issues or feature requests:
1. Check the troubleshooting section
2. Verify all required fields are filled correctly
3. Clear browser cache and try again
4. Contact the development team

## License

© 2026 Education & Youth Support Project. All rights reserved.

## Getting Started

1. **First Time?** Start with the Dashboard to understand the 7-step process
2. **Add Volunteers** - Begin by registering your volunteer team
3. **Get Permissions** - Request permissions from schools/NGOs
4. **Plan Sessions** - Schedule your first session
5. **Collect Feedback** - Document session outcomes
6. **Create Safety Topics** - Build your safety discussion library
7. **Launch Campaigns** - Start awareness initiatives
8. **Generate Reports** - Track and share your impact

---

**Happy Project Managing! 📚✨**
