
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function SourceTaskPage() {
  const { source, taskId } = useParams();

  const [task, setTask] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const apiSource = source === "crm" ? "crm" : "helpdesk";

        const response = await fetch(
`https://employee-task-dashboard-fww6.onrender.com/api/${apiSource}/tasks`        );

        if (!response.ok) {
          throw new Error("Unable to load task details");
        }

        const data = await response.json();

        const foundTask = data.tasks.find(
          item => item.id === taskId
        );

        if (!foundTask) {
          throw new Error("Task not found");
        }

        setTask(foundTask);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchTask();
  }, [source, taskId]);

  if (error) return <p>{error}</p>;
  if (!task) return <p>Loading task details...</p>;

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>{source.toUpperCase()} Application</h1>
      <h2>Task Details</h2>

      <p><strong>Task ID:</strong> {task.id}</p>
      <p><strong>Title:</strong> {task.title}</p>
      <p><strong>Employee:</strong> {task.employee}</p>
      <p><strong>Status:</strong> {task.status}</p>
      <p><strong>Priority:</strong> {task.urgency}</p>
      <p><strong>Deadline:</strong> {new Date(task.deadline).toLocaleString()}</p>

      <button onClick={() => window.location.href = "/"}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default SourceTaskPage;
