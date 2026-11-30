import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getStatistics } from "../services/dashboardService";
function Dashboard({}) {
  const { user } = useAuth();

  const [error, setError] = useState(null);
  const [statistics, setStatistics] = useState({
    projectCount: 0,
    finishedTasks: 0,
    unCompletedTasks: 0,
  });

  const loadStatistics = async () => {
    try {
      const response = await getStatistics();

      setStatistics(response);
    } catch (err) {
      setError(err.response.data.message);
    }
  };

  useEffect(() => {
    loadStatistics();
  }, []);

  return (
    <div>
      {error ? <p className="error">{error}</p> : null}
      <h1>Welcome {user.username}</h1>
    </div>
  );
}

export default Dashboard;
