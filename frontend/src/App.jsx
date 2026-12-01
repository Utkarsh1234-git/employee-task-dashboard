


import { useEffect, useState } from "react";
import { fetchAllTasks } from "./services/taskService";
import { Routes, Route } from "react-router-dom";
import SourceTaskPage from "./components/SourceTaskPage";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchAllTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message || "Unable to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(t => t.status === "Pending").length;
  const progressTasks = tasks.filter(t => t.status === "In Progress").length;
  const completedTasks = tasks.filter(t => t.status === "Completed").length;

  const employees = [...new Set(tasks.map(t => t.employee))];

  const urgencyRank = { High: 1, Medium: 2, Low: 3 };

  const sortedTasks = [...tasks].sort((a, b) => {
    const priorityDifference =
      urgencyRank[a.urgency] - urgencyRank[b.urgency];

    if (priorityDifference !== 0) return priorityDifference;

    return new Date(a.deadline) - new Date(b.deadline);
  });

  const filteredTasks = sortedTasks.filter(task => {
    const employeeMatch =
      selectedEmployee === "All" ||
      task.employee === selectedEmployee;

    const statusMatch =
      selectedStatus === "All" ||
      task.status === selectedStatus;

    return employeeMatch && statusMatch;
  });

  const formatDate = date =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });

 return (
  <Routes>
    <Route
      path="/"
      element={
        <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <span>TaskFlow</span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <div className="nav-item active">
            <span>▦</span>
            Dashboard
          </div>
          <div className="nav-item">
            <span>☷</span>
            All Tasks
          </div>
          <div className="nav-item">
            <span>◷</span>
            Pending Tasks
          </div>
          <div className="nav-item">
            <span>✓</span>
            Completed
          </div>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-label">INTEGRATIONS</div>

          <div className="integration-item">
            <span className="integration-dot crm-dot"></span>
            CRM
            <span className="connected">Connected</span>
          </div>

          <div className="integration-item">
            <span className="integration-dot helpdesk-dot"></span>
            Helpdesk
            <span className="connected">Connected</span>
          </div>

          <div className="sidebar-profile">
            <div className="profile-avatar">UR</div>
            <div>
              <strong>Utkarsh Raj</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace / Dashboard</div>
            <h1>Employee Dashboard</h1>
            <p>Manage and monitor tasks from all your applications.</p>
          </div>

          <button
            className="refresh-btn"
            onClick={loadTasks}
            disabled={loading}
          >
            ↻ {loading ? "Loading..." : "Refresh"}
          </button>
        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon blue">▦</div>
            <div className="stat-info">
              <span>Total Tasks</span>
              <h2>{totalTasks}</h2>
              <small>Across all applications</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">◷</div>
            <div className="stat-info">
              <span>Pending</span>
              <h2>{pendingTasks}</h2>
              <small>Waiting to be completed</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">↻</div>
            <div className="stat-info">
              <span>In Progress</span>
              <h2>{progressTasks}</h2>
              <small>Currently being worked on</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <div className="stat-info">
              <span>Completed</span>
              <h2>{completedTasks}</h2>
              <small>Successfully finished</small>
            </div>
          </div>

        </section>

        {/* Task Section */}
        <section className="task-section">

          <div className="section-header">
            <div>
              <h2>All Tasks</h2>
              <p>Tasks collected from CRM and Helpdesk systems</p>
            </div>

            <span className="task-count">
              {filteredTasks.length} tasks
            </span>
          </div>

          {/* Filters */}
          <div className="filter-toolbar">

            <div className="filter-control">
              <label>EMPLOYEE</label>
              <select
                value={selectedEmployee}
                onChange={e => setSelectedEmployee(e.target.value)}
              >
                <option value="All">All Employees</option>
                {employees.map(employee => (
                  <option key={employee} value={employee}>
                    {employee}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-control">
              <label>STATUS</label>
              <select
                value={selectedStatus}
                onChange={e => setSelectedStatus(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <button
              className="clear-btn"
              onClick={() => {
                setSelectedEmployee("All");
                setSelectedStatus("All");
              }}
            >
              Clear filters
            </button>

          </div>

          {/* Task Table */}
          {loading && (
            <div className="state-message">Loading tasks...</div>
          )}

          {error && (
            <div className="state-message error-state">
              <p>{error}</p>
              <button onClick={loadTasks}>Try Again</button>
            </div>
          )}

          {!loading && !error && filteredTasks.length === 0 && (
            <div className="state-message">
              No tasks found for the selected filters.
            </div>
          )}

          {!loading && !error && filteredTasks.length > 0 && (
            <div className="table-wrapper">
              <table className="task-table">
                <thead>
                  <tr>
                    <th>TASK</th>
                    <th>EMPLOYEE</th>
                    <th>SOURCE</th>
                    <th>PRIORITY</th>
                    <th>DEADLINE</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTasks.map(task => (
                    <tr key={task.id}>
                      <td>
                        <div className="task-name">
                          <strong>{task.title}</strong>
                          <small>{task.id}</small>
                        </div>
                      </td>

                      <td>
                        <span className="employee-name">
                          {task.employee}
                        </span>
                      </td>

                      <td>
                        <span className={`source-badge ${task.source.toLowerCase()}`}>
                          {task.source}
                        </span>
                      </td>

                      <td>
                        <span className={`priority-badge ${task.urgency.toLowerCase()}`}>
                          {task.urgency}
                        </span>
                      </td>

                      <td>
                        <span className="deadline">
                          {formatDate(task.deadline)}
                        </span>
                      </td>

                      <td>
                        <span className={`status-badge ${
                          task.status === "Pending"
                            ? "pending"
                            : task.status === "In Progress"
                            ? "in-progress"
                            : "completed"
                        }`}>
                          {task.status}
                        </span>
                      </td>

                      <td>
                        <a
                          className="action-link"
                          href={task.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open ↗
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="table-footer">
            Showing {filteredTasks.length} of {totalTasks} tasks
            <span>Sorted by urgency and deadline</span>
          </div>

        </section>

        <footer className="dashboard-footer">
          Employee Task Dashboard · CRM & Helpdesk Integration
        </footer>

      </main>
      
            </div>
      }
    />

    <Route
      path="/source/:source/:taskId"
      element={<SourceTaskPage />}
    />
  </Routes>
);
    

  
}


export default App;
