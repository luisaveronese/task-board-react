import Column from "../Column/Column";

function Board({ tasks, onMoveTask, onDeleteTask, onEditTask }) {
  return (
    <main style={styles.board}>
      <Column
        title="Pendente"
        status="todo"
        tasks={tasks}
        onMoveTask={onMoveTask}
        onDeleteTask={onDeleteTask}
        onEditTask={onEditTask}
      />

      <Column
        title="Em Progresso"
        status="doing"
        tasks={tasks}
        onMoveTask={onMoveTask}
        onDeleteTask={onDeleteTask}
        onEditTask={onEditTask}
      />

      <Column
        title="Concluído"
        status="done"
        tasks={tasks}
        onMoveTask={onMoveTask}
        onDeleteTask={onDeleteTask}
        onEditTask={onEditTask}
      />
    </main>
  );
}

const styles = {
  board: {
    padding: "16px",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
  },
};

export default Board;
