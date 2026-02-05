function TaskCard({ task, onDeleteTask, onEditTask }) {
  function handleDragStart(e) {
    e.dataTransfer.setData("task", JSON.stringify(task));
  }

  return (
    <div
      style={styles.card}
      draggable
      onDragStart={handleDragStart}
    >
      <span style={styles.title}>{task.title}</span>

      <div className="task-actions" style={styles.actions}>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onEditTask(task);
          }}
          style={styles.editBtn}
          draggable={false}
        >
          ✏️
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onDeleteTask(task.id);
          }}
          style={styles.deleteBtn}
          draggable={false}
        >
          🗑
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "grab",
    position: "relative",
  },

  title: {
    fontSize: "14px",
    pointerEvents: "none",
  },

  actions: {
    display: "flex",
    gap: "6px",
    opacity: 0,
    transition: "opacity 0.2s ease",
  },

  editBtn: {
    background: "#e0f2fe",
    border: "none",
    borderRadius: "4px",
    padding: "4px 6px",
    cursor: "pointer",
    fontSize: "12px",
  },

  deleteBtn: {
    background: "#fecaca",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    padding: "4px 6px",
  },
};



export default TaskCard;
