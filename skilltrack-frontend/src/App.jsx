import { useState, useEffect } from "react";
import API from "./api";
import GoalForm from "./components/GoalForm";
import GoalList from "./components/GoalList";

function App() {
  const [goals, setGoals] = useState([]);

  const fetchGoals = async () => {
    const res = await API.get("/goals");
    setGoals(res.data);
  };

  const addGoal = async (goalData) => {
    await API.post("/goals", goalData);
    fetchGoals(); // ✅ refresh UI
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  return (
    <div className="container">
      <h1>SkillTrack</h1>
      <GoalForm onAddGoal={addGoal} />
      <GoalList goals={goals} onUpdate={fetchGoals} />
    </div>
  );
}

export default App;
