import { useState } from "react";
import TaskCard from "../TaskCard/TaskCard";

function Column({ title, status, tasks, onMoveTask, onDeleteTask, onEditTask }) {

  const [isOver, setIsOver] = useState(false);

  const filteredTasks = tasks
  .filter(task => task.status === status)
  .sort((a, b) => a.order - b.order);

    function handleDrop(e) {
        e.preventDefault();
        const data = JSON.parse(e.dataTransfer.getData("task"));
        onMoveTask(data.id, status);
    }

  function handleDragOver(e) {
    e.preventDefault(); 
  }

  function handleDragEnter() {
    setIsOver(true);
  }

  function handleDragLeave() {
    setIsOver(false);
  }

  return (
    <section
      style={{
        ...styles.column,
        ...(isOver ? styles.columnActive : {})
      }}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
    >
      <h2>{title}</h2>

      {filteredTasks.length === 0 && (
        <p style={styles.empty}>Sem tarefas</p>
      )}

      {filteredTasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
        />
      ))}
    </section>
  );
}

const styles = {
  column: {
    background: "#f8fafc",
    padding: "12px",
    borderRadius: "8px",
    minHeight: "300px",
    transition: "0.2s ease",
  },
  columnActive: {
    background: "#e0f2fe",
    border: "2px solid #0284c7",
  },
  empty: {
    color: "#94a3b8",
    fontSize: "14px",
  },
};

export default Column;
