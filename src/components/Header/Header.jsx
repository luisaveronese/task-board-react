import Button from "../Button/Button";

function Header({ onNewTask }) {
  return (
    <header style={styles.header}>
      <h1>Dashboard de Tarefas</h1>
      <Button onClick={onNewTask}>Nova Tarefa</Button>
    </header>
  );
}

const styles = {
  header: {
    padding: "16px",
    background: "#1f2933",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
};

export default Header;
