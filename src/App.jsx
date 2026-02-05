import { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import Board from "./components/Board/Board";
import Modal from "./components/TaskModal/TaskModal";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  function addTask(title) {
    setTasks(prev => {
      const todoTasks = prev.filter(t => t.status === "todo");

      const newTask = {
        id: Date.now(),
        title,
        status: "todo",
        order: todoTasks.length,
      };

      return [...prev, newTask];
    });

    setIsModalOpen(false);
  }

  function editTask(taskId, newTitle) {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, title: newTitle }
          : task
      )
    );

    setEditingTask(null);
    setIsModalOpen(false);
  }

  function openEditTask(task) {
    setEditingTask(task);
    setIsModalOpen(true);
  }

  function moveTask(taskId, newStatus) {
    setTasks(prev => {
      const updated = prev.map(task =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      );

      const columnTasks = updated
        .filter(t => t.status === newStatus)
        .sort((a, b) => a.order - b.order)
        .map((task, index) => ({
          ...task,
          order: index,
        }));

      return updated.map(task => {
        const reordered = columnTasks.find(t => t.id === task.id);
        return reordered || task;
      });
    });
  }

  function deleteTask(taskId) {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <>
      <Header onNewTask={() => {
        setEditingTask(null);
        setIsModalOpen(true);
      }} />

      <Board
        tasks={tasks}
        onMoveTask={moveTask}
        onDeleteTask={deleteTask}
        onEditTask={openEditTask}
      />

      {isModalOpen && (
        <Modal
          onClose={() => {
            setIsModalOpen(false);
            setEditingTask(null);
          }}
          onSave={(title) =>
            editingTask
              ? editTask(editingTask.id, title)
              : addTask(title)
          }
          initialValue={editingTask?.title || ""}
        />
      )}
    </>
  );
}

export default App;
