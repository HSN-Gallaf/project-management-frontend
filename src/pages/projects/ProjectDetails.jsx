import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { Calendar } from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/monarch";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import listPlugin from "@fullcalendar/react/list";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/green.css";

import {
  deleteOneProject,
  getProjectById,
  getProjectMembers,
  updateMembers,
} from "../../services/projectService";
import { getAllUsers } from "../../services/authService";
import {
  getProjectTasks,
  updateTaskById,
  deleteTaskById,
} from "../../services/taskService";
import { useAuth } from "../../context/AuthContext";
import "./projects.css";
import { showToast } from "../../components/showToast";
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
  const [members, setMembers] = useState([]);
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState([]);
  const [editing, setEditing] = useState(false);

  const { projectId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const notifyDelete = () =>
    showToast("Project Deleted Successfully", "#dc2626");

  async function loadProject() {
    try {
      const projectResponse = await getProjectById(projectId);
      setProject(projectResponse);

      // only members can see the tasks
      if (projectResponse.members.includes(user._id)) {
        const tasksResponse = await getProjectTasks(projectId);
        setTasks(tasksResponse);
        setMembers(await getProjectMembers(projectId));
      }
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  const handleDeleteProject = async () => {
    try {
      const response = await deleteOneProject(projectId);
      navigate("/projects");
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadProject();
  }, [projectId]);

  async function handleStatusChange(task, newStatus) {
    await updateTaskById(task._id, {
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
    await deleteTaskById(taskId);
    notifyDelete();

    loadProject();
  }

  async function startEditing() {
    try {
      setUsers(await getAllUsers());
      setSelected(project.members);
      setEditing(true);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  function handleToggle(userId) {
    if (selected.includes(userId)) {
      setSelected(selected.filter((id) => id !== userId));
    } else {
      setSelected([...selected, userId]);
    }
  }

  async function handleSaveMembers() {
    try {
      await updateMembers(projectId, selected);
      setEditing(false);
      loadProject();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  if (!project) return <p className="error">{error}</p>;

  const isMember = project.members.includes(user._id);

  const countedTasks = tasks.filter((task) => task.status !== "cancelled");
  const doneTasks = countedTasks.filter((task) => task.status === "finished");
  const progress =
    countedTasks.length === 0
      ? 0
      : Math.round((doneTasks.length / countedTasks.length) * 100);

  return (
    <main className="container page">
      <Link className="back-link" to="/projects">
        ← Back to projects
      </Link>
      <div className="page-header">
        <div>
          <h1>{project.name}</h1>
          <div className="project-meta">
            <span className={`badge badge-${project.status}`}>
              {project.status}
            </span>
            <span className={`badge badge-${project.priority}`}>
              {project.priority}
            </span>
            <span>{project.category}</span>
          </div>
        </div>

        <div className="project-header-actions">
          {project.owner === user._id ? (
            <Link className="btn" to={`/projects/${projectId}/edit`}>
              Edit project
            </Link>
          ) : null}
          {isMember ? (
            <Link
              className="btn btn-primary"
              to={`/projects/${projectId}/tasks/create`}
            >
              Add task
            </Link>
          ) : null}
        </div>
      </div>
      <div className="card project-summary">
        <p className="project-description">
          {project.description || "No description yet."}
        </p>

        <div className="project-facts">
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
          <div className="project-progress-text">
            <span>Progress</span>
            <strong>{progress}%</strong>
          </div>
          <div className="project-bar">
            <div
              className="project-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
      {tasks.length === 0 && project.owner == user._id ? (
        <div className="delete-project-btn">
          <button
            className="btn btn-small btn-danger"
            onClick={handleDeleteProject}
          >
            Delete Project
          </button>
        </div>
      ) : null}

      {isMember ? (
        <>
          <div className="project-tabs">
            <button
              className={tab === "board" ? "project-tab-active" : "project-tab"}
              onClick={() => setTab("board")}
            >
              Board
            </button>
            <button
              className={
                tab === "calendar" ? "project-tab-active" : "project-tab"
              }
              onClick={() => setTab("calendar")}
            >
              Calendar
            </button>
            <button
              className={
                tab === "members" ? "project-tab-active" : "project-tab"
              }
              onClick={() => setTab("members")}
            >
              Members
            </button>
          </div>

          <p className="error">{error}</p>

          {tasks.length === 0 && tab !== "members" ? (
            <div className="empty">
              <p>No tasks yet. Add the first one to get started.</p>
              <Link
                className="btn btn-primary"
                to={`/projects/${projectId}/tasks/create`}
              >
                Add task
              </Link>
            </div>
          ) : null}

          {tasks.length > 0 && tab === "board" ? (
            <div className="project-board">
              {STATUSES.map((status) => {
                const columnTasks = tasks.filter(
                  (task) => task.status === status.value,
                );

                return (
                  <div className="project-column" key={status.value}>
                    <div className="project-column-head">
                      <span>{status.label}</span>
                      <span className="project-count">
                        {columnTasks.length}
                      </span>
                    </div>

                    {columnTasks.map((oneTask) => (
                      <div
                        className={`project-task-card ${oneTask.assignedTo === user._id ? "project-task-mine" : ""}`}
                        key={oneTask._id}
                      >
                        <div className="project-task-top">
                          <h3 className="project-task-name">
                            <Link to={`/tasks/${oneTask._id}`}>
                              {oneTask.name}
                            </Link>
                          </h3>
                          <span className={`badge badge-${oneTask.priority}`}>
                            {oneTask.priority}
                          </span>
                        </div>

                        {oneTask.description ? (
                          <p className="project-task-description">
                            {oneTask.description}
                          </p>
                        ) : null}

                        <p className="project-task-date">
                          Due {new Date(oneTask.dueDate).toLocaleDateString()}
                        </p>

                        {oneTask.assignedTo === user._id ? (
                          <div className="project-task-actions">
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
                            <Link
                              className="btn btn-small"
                              to={`/tasks/${oneTask._id}/edit`}
                            >
                              Edit
                            </Link>
                            <button
                              className="btn btn-small btn-danger"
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

          {tab === "members" ? (
            <div>
              <div className="project-members-head">
                <h2>{members.length} members</h2>
                {project.owner === user._id && !editing ? (
                  <button className="btn" onClick={startEditing}>
                    Manage members
                  </button>
                ) : null}
              </div>

              {editing ? (
                <div className="card">
                  <p className="help-text">
                    Choose who can see and work on this project.
                  </p>
                  <div className="project-user-list">
                    {users.map((oneUser) => (
                      <label className="project-user-option" key={oneUser._id}>
                        <input
                          type="checkbox"
                          checked={selected.includes(oneUser._id)}
                          disabled={oneUser._id === project.owner}
                          onChange={() => handleToggle(oneUser._id)}
                        />
                        <span className="avatar">
                          {oneUser.firstName[0]}
                          {oneUser.lastName[0]}
                        </span>
                        <span>
                          <strong>
                            {oneUser.firstName} {oneUser.lastName}
                          </strong>
                          <span className="project-member-email">
                            {oneUser.username}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                  <div className="form-actions">
                    <button
                      className="btn btn-primary"
                      onClick={handleSaveMembers}
                    >
                      Save members
                    </button>
                    <button className="btn" onClick={() => setEditing(false)}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="project-member-grid">
                  {members.map((oneMember) => (
                    <div className="card project-member" key={oneMember._id}>
                      <span className="avatar">
                        {oneMember.firstName[0]}
                        {oneMember.lastName[0]}
                      </span>
                      <div>
                        <strong>
                          {oneMember.firstName} {oneMember.lastName}
                        </strong>
                        <span className="project-member-email">
                          {oneMember._id === project.owner ? "Owner" : "Member"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : null}
        </>
      ) : (
        <p className="error">Only project members can see the tasks.</p>
      )}
    </main>
  );
}

export default ProjectDetails;
