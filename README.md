# Tasklane Frontend

## Overview

Tasklane helps teams organize projects, track deadlines, and keep task notes in one place. Create an account or sign in, then open **My view** for a dashboard of your work. Use **Projects** to create a project or open one you belong to. Inside a project, switch between the task board, calendar, and member list. Open a task to review its details or add a note.

## Live Application

| Resource | Link |
| --- | --- |
| Frontend | [Local frontend](http://localhost:5173). A production URL is pending confirmation. |
| Backend API | [Local API](http://localhost:3000). A production URL is pending confirmation. |
| Backend repository | [project-management-backend](https://github.com/HSN-Gallaf/project-management-backend) |

## Screenshots

The screenshots show the local frontend. Signed-in pages use sample data.

### Home Page

![Tasklane landing page with sign-up links and a sample project board](docs/screenshots/home.png)

### Feature Page — Project Board

![A project board showing project progress and tasks grouped by status](docs/screenshots/project-board.png)

### Other Pages — Dashboard and Notes

![The dashboard showing task counts, a task status chart, and project progress](docs/screenshots/dashboard.png)

![The notes page showing saved notes with links to their tasks](docs/screenshots/notes.png)

## Technologies Used

- React and React DOM for the interface, with Vite for development and builds
- React Router for navigation and protected pages
- Axios for API requests and bearer token handling
- CSS and CSS Modules for styling, with React-Bootstrap for dashboard progress bars
- FullCalendar for deadline views and MUI X Charts for the task status chart
- React Hot Toast for in-app notifications and ESLint for linting

## Features

- Register, sign in, and sign out. Protected pages redirect signed-out visitors to the sign-in page.
- Search projects by name and filter them by category. Project owners can edit projects, manage membership, and delete projects that have no tasks.
- View project tasks on a board or calendar. Project members can create tasks assigned to themselves, and assignees can update status, edit details, or delete their tasks.
- See task counts and project progress on the dashboard, and review assigned task deadlines in the personal calendar.
- Read and add notes on task detail pages, browse your notes in one place, and delete notes you wrote.
- Update your profile details and profile image.

## Project Structure

```text
src/
├── assets/
├── components/
├── context/
├── pages/
│   ├── auth/
│   ├── projects/
│   └── tasks/
├── services/
├── utils/
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

`components/` contains shared navigation, authentication guards, and toast helpers. `context/` stores the signed-in user. `services/` contains API calls, and `utils/` holds formatting and progress helpers. Global styles live in `index.css`, with page-specific styles alongside their components.

## Getting Started

### Prerequisites

- Node.js 22.13 or newer on the 22.x line, or Node.js 24 LTS, and npm
- A running Tasklane API. Follow the [backend setup instructions](https://github.com/HSN-Gallaf/project-management-backend).

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/HSN-Gallaf/project-management-frontend.git
cd project-management-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create `.env` in the repository root and set the API origin.

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

The backend's `CLIENT_URL` must match the frontend origin you open in your browser.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Use `npm run build` for a production build, `npm run preview` to serve that build locally, and `npm run lint` to run ESLint.

## Application Routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | Home | Public |
| `/sign-up` | Registration | Public |
| `/sign-in` | Sign-in | Public |
| `/dashboard` | My view dashboard | Signed in |
| `/projects` | Project list and filters | Signed in |
| `/projects/create` | Create project | Signed in |
| `/projects/:projectId` | Project details, board, calendar, and members | Signed in. Project tabs are available to members |
| `/projects/:projectId/edit` | Edit project | Signed in. Saving requires project ownership |
| `/projects/:projectId/tasks/create` | Create task | Signed in. Creating requires project membership |
| `/tasks/:taskId` | Task details and notes | Signed in |
| `/tasks/:taskId/edit` | Edit task | Signed in. Saving requires being the task assignee |
| `/calander` | Personal calendar | Signed in |
| `/notes` | My notes | Signed in |
| `/profile` | My profile | Signed in |

`/calander` is the current URL spelling.

## User Stories

- As a new user, I can create an account and sign in to access my workspace.
- As a project owner, I can add teammates so they can see the project's board and deadlines.
- As a project member, I can create a task for myself and move it through the board as work progresses.
- As a teammate, I can leave a note on a task to preserve context for the next person who opens it.
- As a signed-in user, I can see overdue work on my dashboard and check upcoming deadlines in my calendar.

## Future Enhancements

- Add an edit action for notes in the task view.
- Let project owners assign tasks to other members and filter the board by assignee.
- Add a dedicated page for unknown routes.

## Team Members

| Name | GitHub |
| --- | --- |
| Hasan Alqallaf | [HSN-Gallaf](https://github.com/HSN-Gallaf) |
| Hasan Ali | [Ameer2k](https://github.com/Ameer2k) |

## Credits

- General Assembly SEB-16 Bahrain class reference. [React Hoot frontend class code](https://github.com/SEB-16-Bahrain/react-hoot-front-end/tree/main/class-code/frontend)
- Application packages include `react`, `react-dom`, `react-router`, `axios`, `@fullcalendar/react`, `temporal-polyfill`, `@mui/material`, `@mui/x-charts`, `@emotion/react`, `@emotion/styled`, `bootstrap`, `react-bootstrap`, and `react-hot-toast`.
- Development tooling includes `vite`, `@vitejs/plugin-react`, and ESLint with its React Hooks and React Refresh plugins.
