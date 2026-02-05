import { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import Board from "../components/Board/Board";
import TaskModal from "../components/TaskModal/TaskModal";

const STORAGE_KEY = "dashboard_tasks";

function Home() {
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem(STORAGE_KEY);
    return storedTasks ? JSON.parse(storedTasks) : [
      {
        id: 1,
        title: "Criar layout do dashboard",
        status: "todo",
        priority: "high",
      },
    ];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  function openModal() {
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  function addTask(newTask) {
    setTasks((prevTasks) => [
      ...prevTasks,
      {
        id: Date.now(),
        ...newTask,
      },
    ]);
  }

  function deleteTask(taskId) {
        setTasks((prevTasks) =>
            prevTasks.filter((task) => task.id !== taskId)
        );
    }

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  return (
    <>
      <Header onNewTask={openModal} />
      <Board tasks={tasks} />
      <TaskModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onAddTask={addTask}
      />
    </>
  );
}

export default Home;
