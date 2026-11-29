import { Calendar } from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/monarch";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import listPlugin from "@fullcalendar/react/list";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/green.css";

import { getMyProjectTasks } from "../services/taskService";

import { useEffect, useState } from "react";
import { data, useParams } from "react-router";

const CalanderPage = () => {
  const { projectId } = useParams();

  const [error, setError] = useState(null);
  const [tasks, setTasks] = useState([]);

  const loadMyProjectTasks = async () => {
    try {
      const response = await getMyProjectTasks(projectId);

      setTasks(response);
      console.log(response);
      //   console.log(tasks);
    } catch (err) {
      setError(err.response.data.message);
    }
  };

  useEffect(() => {
    loadMyProjectTasks();
  }, []);

  return (
    <div>
      <h1>Calander</h1>
      {error}
      {tasks ? (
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
    </div>
  );
};

export default CalanderPage;
