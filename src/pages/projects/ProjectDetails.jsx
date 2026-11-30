import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { Calendar } from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/monarch";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import listPlugin from "@fullcalendar/react/list";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/green.css";

import api from "../../services/api";
import { getOneProject } from "../../services/projectService";
import {
  getAllProjectTasks,
  deleteOneTask,
} from "../../services/taskService";
import { useAuth } from "../../context/AuthContext";

const STATUSES = [
  { value: "pending", label: "To do" },
  { value: "started", label: "In progress" },
  { value: "finished", label: "Done" },
  { value: "cancelled", label: "Cancelled" },
];

function ProjectDetails() {
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [tab, setTab] = useState("board");
  const [error, setError] = useState("");

  const { projectId } = useParams();
  const { user } = useAuth();

  async function loadProject() {
    try {
      const projectResponse = await getOneProject(projectId);
      setProject(projectResponse);

      // only members can see the tasks
      if (projectResponse.members.includes(user._id)) {
        const tasksResponse = await getAllProjectTasks(projectId);
        setTasks(tasksResponse);
      }
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  useEffect(() => {
    loadProject();
  }, [projectId]);

  async function handleStatusChange(task, newStatus) {
    await api.put(`/tasks/${task._id}`, {
      name: task.name,
      description: task.description,
      priority: task.priority,
      startDate: task.startDate.slice(0, 10),
      dueDate: task.dueDate.slice(0, 10),
      status: newStatus,
    });
    loadProject();
  }

  async function handleDeleteTask(taskId) {
    await deleteOneTask(taskId);
    loadProject();
  }

  if (!project) return <p>{error}</p>;

  const isMember = project.members.includes(user._id);

  const countedTasks = tasks.filter((task) => task.status !== "cancelled");
  const doneTasks = countedTasks.filter((task) => task.status === "finished");
  const progress =
    countedTasks.length === 0
      ? 0
      : Math.round((doneTasks.length / countedTasks.length) * 100);

  return (
    <main>
      <Link to="/projects">← Back to projects</Link>

      <div>
        <div>
          <h1>{project.name}</h1>
          <div>
            <span>{project.status}</span>
            <span>{project.priority}</span>
            <span>{project.category}</span>
          </div>
        </div>

        <div>
          {project.owner === user._id ? (
            <Link to={`/projects/${projectId}/edit`}>Edit project</Link>
          ) : null}
          {isMember ? (
            <Link to={`/projects/${projectId}/tasks/create`}>Add task</Link>
          ) : null}
        </div>
      </div>

      <div>
        <p>{project.description || "No description yet."}</p>

        <div>
          <div>
            <span>Start</span>
            <strong>{new Date(project.startDate).toLocaleDateString()}</strong>
          </div>
          <div>
            <span>Due</span>
            <strong>{new Date(project.dueDate).toLocaleDateString()}</strong>
          </div>
          <div>
            <span>Members</span>
            <strong>{project.members.length}</strong>
          </div>
          <div>
            <span>Tasks</span>
            <strong>{tasks.length}</strong>
          </div>
        </div>

        <div>
          <div>
            <span>Progress</span>
            <strong>{progress}%</strong>
          </div>
          <div>
            <div style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>

      {isMember ? (
        <>
          <div>
            <button onClick={() => setTab("board")}>Board</button>
            <button onClick={() => setTab("calendar")}>Calendar</button>
          </div>

          <p>{error}</p>

          {tasks.length === 0 ? (
            <div>
              <p>No tasks yet. Add the first one to get started.</p>
              <Link to={`/projects/${projectId}/tasks/create`}>Add task</Link>
            </div>
          ) : null}

          {tasks.length > 0 && tab === "board" ? (
            <div>
              {STATUSES.map((status) => {
                const columnTasks = tasks.filter(
                  (task) => task.status === status.value,
                );

                return (
                  <div key={status.value}>
                    <div>
                      <span>{status.label}</span>
                      <span>{columnTasks.length}</span>
                    </div>

                    {columnTasks.map((oneTask) => (
                      <div key={oneTask._id}>
                        <div>
                          <h3>
                            <Link to={`/tasks/${oneTask._id}`}>
                              {oneTask.name}
                            </Link>
                          </h3>
                          <span>{oneTask.priority}</span>
                        </div>

                        {oneTask.description ? (
                          <p>{oneTask.description}</p>
                        ) : null}

                        <p>
                          Due {new Date(oneTask.dueDate).toLocaleDateString()}
                        </p>

                        {oneTask.assignedTo === user._id ? (
                          <div>
                            <select
                              value={oneTask.status}
                              onChange={(event) =>
                                handleStatusChange(oneTask, event.target.value)
                              }
                            >
                              {STATUSES.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                            <Link to={`/tasks/${oneTask._id}/edit`}>Edit</Link>
                            <button
                              onClick={() => handleDeleteTask(oneTask._id)}
                            >
                              Delete
                            </button>
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ) : null}

          {tasks.length > 0 && tab === "calendar" ? (
            <Calendar
              colorScheme="light"
              plugins={[themePlugin, timeGridPlugin, listPlugin]}
              headerToolbar={{
                start: "prev,next title",
                end: "timeGridWeek,timeGridDay,listWeek",
              }}
              initialView="timeGridWeek"
              events={tasks.map((task) => ({
                title: task.name,
                date: task.dueDate,
              }))}
            />
          ) : null}
        </>
      ) : (
        <p>Only project members can see the tasks.</p>
      )}
    </main>
  );
}

export default ProjectDetails;
