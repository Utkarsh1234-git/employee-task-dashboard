# Employee Task Dashboard

A responsive React-based dashboard that combines employee tasks from two mock REST APIs: CRM and Helpdesk.

## Features

- Fetches tasks from CRM and Helpdesk APIs.
- Displays all tasks in a single dashboard.
- Automatically prioritizes tasks by urgency:
  - High
  - Medium
  - Low
- Sorts tasks by deadline within the same priority.
- Filters tasks by employee and status.
- Displays task details through clickable source links.
- Shows task statistics, including total, pending, in-progress, and completed tasks.
- Handles API errors with a retry option.
- Responsive user interface.

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- React Router DOM

**Backend**
- Node.js
- Express.js
- REST APIs
- CORS

## Project Structure

```text
employee-task-dashboard/
├── backend/
│   ├── data/
│   │   ├── crmTasks.js
│   │   └── helpdeskTasks.js
│   ├── routes/
│   │   ├── crm.js
│   │   └── helpdesk.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── SourceTaskPage.jsx
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd employee-task-dashboard
```

### 2. Start the Backend

Open a terminal:

```bash
cd backend
npm install
npm run dev
```

Backend runs at:

`http://localhost:4000`

### 3. Start the Frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/crm/tasks` | Fetch CRM tasks |
| GET | `/api/helpdesk/tasks` | Fetch Helpdesk tasks |

## Task Prioritization

Tasks are sorted according to urgency:

1. High priority
2. Medium priority
3. Low priority

Tasks with the same priority are sorted by their deadline, with earlier deadlines first.

## Task Details

Clicking the task action link opens its corresponding CRM or Helpdesk task details page within the application.

## Error Handling

The dashboard handles API failures and displays an error message with a retry option when tasks cannot be loaded.

## Note

This project currently uses mock CRM and Helpdesk REST APIs with sample task data for demonstration purposes.
