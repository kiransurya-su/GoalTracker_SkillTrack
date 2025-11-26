import { useState, useEffect } from "react";
import API from "../api";

function ProgressLog({ goal, onClose }) {
  const [logs, setLogs] = useState([]);
  const [note, setNote] = useState("");
  const [progress, setProgress] = useState("");
  const [closing, setClosing] = useState(false);

    const handleClose = () => {
    setClosing(true);
    setTimeout(() => onClose(), 250);
    };
  const fetchLogs = async () => {
    const res = await API.get(`/progress/${goal.id}`);
    setLogs(res.data);
  };

  const addLog = async () => {
  const res = await API.post(`/progress/${goal.id}`, {
    note,
    progress: parseInt(progress),
  });

  // ✅ Immediately update parent goal progress
  onProgressUpdate(parseInt(progress));

  setNote("");
  setProgress("");
  fetchLogs();
};


  const deleteLog = async (logId) => {
    await API.delete(`/progress/${logId}`);
    fetchLogs();
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="card slide-up" style={{ marginTop: "25px" }}>
      <h2>Progress: {goal.title}</h2>

      <input
        placeholder="Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <input
        type="number"
        placeholder="Progress %"
        value={progress}
        onChange={(e) => setProgress(e.target.value)}
      />

      <button onClick={addLog}>Add</button>
      <button onClick={handleClose} style={{ marginLeft: "8px", background: "gray" }}>
        Close
      </button>

      <h3 style={{ marginTop: "20px" }}>History</h3>

      {logs.map((log) => (
        <div key={log.id} className="card" style={{ background: "#fafafa" }}>
          <p>{log.note}</p>
          <p>{log.progress}%</p>
          <button
            style={{ background: "red", marginTop: "5px" }}
            onClick={() => deleteLog(log.id)}
          >
            Delete Log
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProgressLog;
