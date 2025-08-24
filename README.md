# Student Assignment Deadline Tracker

## The Problem
Students juggle assignments across multiple platforms - Canvas, Blackboard, Google Classroom, Moodle, and more. Critical deadlines get buried in different portals, leading to missed submissions and unnecessary stress. Students waste time checking 4-5 different systems daily just to see what's due.

## The Solution
A unified dashboard that aggregates all assignment deadlines from multiple learning management systems into one prioritized view. Shows what's due today, this week, and upcoming - with smart color coding for urgency and completion status.

## How It Makes Students' Lives Easier
- **One glance, all deadlines**: No more portal-hopping to check what's due
- **Smart prioritization**: Urgent items bubble to the top automatically  
- **Stress reduction**: Clear visual indicators prevent last-minute surprises
- **Time savings**: 30 seconds instead of 5 minutes to check all assignments
- **Mobile-friendly**: Quick checks between classes on any device

## Features
- Real-time deadline aggregation from multiple sources
- Color-coded urgency system (red = due today, yellow = due this week)
- Assignment completion tracking
- Course-based filtering and organization
- Responsive design for desktop and mobile

Built with vanilla JavaScript, HTML5, and CSS3. No frameworks required - lightweight and fast. Deployed on Vercel.

## Getting Started

Simply open `index.html` in your browser or deploy to any static hosting service:

1. **Local Development**: Open `index.html` directly in your browser
2. **Deploy to Vercel**: Push to GitHub and connect to Vercel for instant deployment
3. **Other Hosting**: Upload files to any static hosting service (Netlify, GitHub Pages, etc.)

## File Structure
\`\`\`
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # Application logic and data management
└── README.md           # This file
\`\`\`

## Demo Data
The app includes realistic mock data simulating assignments from:
- Canvas (Computer Science courses)
- Blackboard (Database Systems, Ethics)
- Google Classroom (Marketing)
- Moodle (Mathematics)

In a production version, this would integrate with actual LMS APIs to fetch real assignment data.
