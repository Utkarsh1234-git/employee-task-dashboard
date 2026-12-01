
const API_BASE_URL = "https://employee-task-dashboard-fww6.onrender.com/api";
// Fetch CRM tasks
export const fetchCRMTasks = async () => {
  const response = await fetch(`${API_BASE_URL}/crm/tasks`);

  if (!response.ok) {
    throw new Error("Failed to fetch CRM tasks");
  }

  const data = await response.json();

  return data.tasks.map(task => ({
    ...task,
    source: "CRM"
  }));
};

// Fetch Helpdesk tasks
export const fetchHelpdeskTasks = async () => {
  const response = await fetch(`${API_BASE_URL}/helpdesk/tasks`);

  if (!response.ok) {
    throw new Error("Failed to fetch Helpdesk tasks");
  }

  const data = await response.json();

  return data.tasks.map(task => ({
    ...task,
    source: "Helpdesk"
  }));
};

// Fetch tasks from both APIs
export const fetchAllTasks = async () => {
  const results = await Promise.all([
    fetchCRMTasks(),
    fetchHelpdeskTasks()
  ]);

  return [...results[0], ...results[1]];
};
