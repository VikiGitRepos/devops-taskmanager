const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, name: "Learn AWS EC2" },
  { id: 2, name: "Learn DevOps basics" }
];

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const task = {
    id: Date.now(),
    name: req.body.name
  };

  if (!task.name || !task.name.trim()) {
    return res.status(400).json({ error: "Task name required" });
  }

  tasks.push(task);
  res.status(201).json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  tasks = tasks.filter(
    task => task.id !== Number(req.params.id)
  );

  res.json({ message: "Task deleted" });
});

app.listen(3000, "127.0.0.1", () => {
  console.log("Backend running on port 3000");
});
