import { useState } from "react";
import ProgressLog from "./ProgressLog";
import API from "../api";

function GoalList({ goals, onUpdate }) {
    const [selectedGoal, setSelectedGoal] = useState(null);

    const deleteGoal = async (id) => {
        await API.delete(`/goals/${id}`);
        onUpdate(); // ✅ refresh list
    };

    return (
        <>
            <h2 style={{ marginBottom: "15px" }}>Your Goals</h2>

            {goals.map((goal, index) => (
                <div
                    key={goal.id}
                    className="card slide-up"
                    style={{
                        animationDelay: `${index * 0.1}s`,
                        padding: "15px",
                        borderRadius: "12px",
                        boxShadow: "0 3px 10px rgba(0,0,0,0.12)",
                        marginBottom: "15px",
                        background: "white"
                    }}
                >
                    <h3 style={{ marginBottom: "6px" }}>{goal.title}</h3>

                    <p style={{ margin: "4px 0" }}>{goal.description}</p>

                    <p style={{ margin: "4px 0", fontSize: "14px" }}>
                        <strong>Category:</strong> {goal.category}
                    </p>

                    <p style={{ margin: "4px 0", fontSize: "14px" }}>
                        <strong>Deadline:</strong> {goal.deadline}
                    </p>

                    {/* ✅ Progress Bar */}
                    <div className="progress-bar" style={{ marginTop: "10px" }}>
                        <div
                            className="progress-fill"
                            style={{
                                width: `${goal.progress}%`,
                                background:
                                    goal.progress < 34
                                        ? "#ef4444"
                                        : goal.progress < 67
                                            ? "#f59e0b"
                                            : "#22c55e"
                            }}
                        ></div>
                    </div>

                    <p style={{ fontSize: "14px", marginTop: "6px" }}>
                        {goal.progress}% Complete
                    </p>

                    {/* ✅ Buttons */}
                    <div style={{ marginTop: "10px" }}>
                        <button
                            onClick={() => setSelectedGoal(goal)}
                            style={{
                                background: "#2196F3",
                                color: "white",
                                border: "none",
                                padding: "8px 12px",
                                borderRadius: "6px",
                                cursor: "pointer"
                            }}
                        >
                            View Progress
                        </button>

                        <button
                            onClick={() => deleteGoal(goal.id)}
                            style={{
                                background: "#E53935",
                                color: "white",
                                border: "none",
                                padding: "8px 12px",
                                borderRadius: "6px",
                                cursor: "pointer",
                                marginLeft: "10px"
                            }}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}

            {/* ✅ Progress Log Popup */}
            {selectedGoal && (
                <ProgressLog
                    goal={selectedGoal}
                    onClose={() => setSelectedGoal(null)}
                    onProgressUpdate={(newProgress) => {
                        selectedGoal.progress = newProgress; // ✅ Update UI immediately
                        onUpdate(); // ✅ Sync backend list
                    }}
                />
            )}
        </>
    );
}

export default GoalList;
