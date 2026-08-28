import React, { useEffect, useState } from "react";

function TaskForm({
  addTask,
  updateTask,
  taskToEdit,
  cancelEdit,
}) {
  const [name, setName] = useState("");
  const [description, setDescription] =
    useState("");

  const [errors, setErrors] = useState({});

  // Fill the form when a task is selected for editing
  useEffect(() => {
    if (taskToEdit) {
      setName(taskToEdit.name);
      setDescription(taskToEdit.description);
    } else {
      setName("");
      setDescription("");
    }

    setErrors({});
  }, [taskToEdit]);

  // Validate form values
  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name =
        "Task name is required.";
    }

    if (!description.trim()) {
      newErrors.description =
        "Task description is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Add or update a task
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (taskToEdit) {
      updateTask({
        ...taskToEdit,
        name: name.trim(),
        description: description.trim(),
      });
    } else {
      addTask({
        name: name.trim(),
        description: description.trim(),
      });
    }

    setName("");
    setDescription("");
    setErrors({});
  };

  return (
    <section className="form-card">
      <div className="form-header">
        <div>
          <span className="form-label">
            {taskToEdit
              ? "EDIT TASK"
              : "NEW TASK"}
          </span>

          <h2>
            {taskToEdit
              ? "Update your task"
              : "What needs to be done?"}
          </h2>
        </div>

        {taskToEdit && (
          <button
            type="button"
            className="cancel-button"
            onClick={cancelEdit}
          >
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">
            Task name
          </label>

          <input
            id="name"
            type="text"
            placeholder="Example: Finish React checkpoint"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
            className={
              errors.name ? "input-error" : ""
            }
          />

          {errors.name && (
            <span className="error-message">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="description">
            Description
          </label>

          <textarea
            id="description"
            placeholder="Describe what needs to be done..."
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            className={
              errors.description
                ? "input-error"
                : ""
            }
          />

          {errors.description && (
            <span className="error-message">
              {errors.description}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="submit-button"
        >
          {taskToEdit
            ? "Save Changes"
            : "Add Task"}
        </button>
      </form>
    </section>
  );
}

export default TaskForm;