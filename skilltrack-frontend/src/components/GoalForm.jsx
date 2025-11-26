import { useState } from "react";

function GoalForm({ onAddGoal }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    progress: 0,
    category: "",
    deadline: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddGoal(form);
    setForm({
      title: "",
      description: "",
      progress: 0,
      category: "",
      deadline: ""
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card slide-up"
      style={{
        marginBottom: "20px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px"
      }}
    >
      <h2>Add New Goal</h2>

      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />

      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />

      <input
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
      />

      {/* ✅ DATE PICKER */}
      <input
        type="date"
        name="deadline"
        value={form.deadline}
        onChange={handleChange}
      />

      <button
        type="submit"
        style={{
          background: "#4CAF50",
          color: "white",
          padding: "10px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer"
        }}
      >
        Add Goal
      </button>
    </form>
  );
}

export default GoalForm;
