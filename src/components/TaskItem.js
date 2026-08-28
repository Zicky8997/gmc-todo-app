import React from "react";

function TaskItem({
  task,
  toggleTask,
  deleteTask,
  editTask,
}) {
  return (
    <article
      className={`task-item ${
        task.completed ? "task-completed" : ""
      }`}
    >
      <button
        className={`check-button ${
          task.completed ? "checked" : ""
        }`}
        onClick={() => toggleTask(task.id)}
        title="Toggle task status"
      >
        {task.completed ? "✓" : ""}
      </button>

      <div
        className="task-content"
        onClick={() => editTask(task)}
      >
        <div className="task-title-row">
          <h3>{task.name}</h3>

          <span
            className={`status ${
              task.completed
                ? "status-completed"
                : "status-active"
            }`}
          >
            {task.completed
              ? "Completed"
              : "Active"}
          </span>
        </div>

        <p>{task.description}</p>
      </div>

      <div className="task-actions">
        <button
          className="edit-button"
          onClick={() => editTask(task)}
        >
          Edit
        </button>

        <button
          className="delete-button"
          onClick={() =>
            deleteTask(task.id)
          }
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;