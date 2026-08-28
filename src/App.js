import React, { useEffect, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import "./App.css";

function App() {
  // Load tasks from localStorage when the application starts
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [taskToEdit, setTaskToEdit] = useState(null);

  const [filter, setFilter] = useState("all");

  // Save tasks every time the task list changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      name: task.name,
      description: task.description,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask,
    ]);
  };

  // Update an existing task
  const updateTask = (updatedTask) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    );

    setTaskToEdit(null);
  };

  // Delete a task
  const deleteTask = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
      return;
    }

    setTasks((previousTasks) =>
      previousTasks.filter(
        (task) => task.id !== id
      )
    );

    if (taskToEdit?.id === id) {
      setTaskToEdit(null);
    }
  };

  // Toggle completed / active state
  const toggleTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  // Select a task for editing
  const editTask = (task) => {
    setTaskToEdit(task);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Cancel editing
  const cancelEdit = () => {
    setTaskToEdit(null);
  };

  // Filter the displayed tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="app">
      <main className="todo-container">
        <header className="app-header">
          <span className="eyebrow">
            PRODUCTIVITY
          </span>

          <h1>My Tasks</h1>

          <p>
            Organize your work and keep track of
            what needs to be done.
          </p>
        </header>

        <section className="stats">
          <div>
            <strong>{tasks.length}</strong>
            <span>Total</span>
          </div>

          <div>
            <strong>
              {tasks.length - completedTasks}
            </strong>
            <span>Active</span>
          </div>

          <div>
            <strong>{completedTasks}</strong>
            <span>Completed</span>
          </div>
        </section>

        <TaskForm
          addTask={addTask}
          updateTask={updateTask}
          taskToEdit={taskToEdit}
          cancelEdit={cancelEdit}
        />

        <section className="task-section">
          <div className="task-toolbar">
            <h2>Your tasks</h2>

            <div className="filters">
              <button
                className={
                  filter === "all" ? "active-filter" : ""
                }
                onClick={() => setFilter("all")}
              >
                All
              </button>

              <button
                className={
                  filter === "active"
                    ? "active-filter"
                    : ""
                }
                onClick={() => setFilter("active")}
              >
                Active
              </button>

              <button
                className={
                  filter === "completed"
                    ? "active-filter"
                    : ""
                }
                onClick={() =>
                  setFilter("completed")
                }
              >
                Completed
              </button>
            </div>
          </div>

          <TaskList
            tasks={filteredTasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        </section>
      </main>
    </div>
  );
}

export default App;