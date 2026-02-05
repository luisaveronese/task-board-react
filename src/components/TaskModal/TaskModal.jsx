import { useState } from "react";

function TaskModal({ onClose, onSave }) {
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title) return;
    onSave(title);
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>Nova Tarefa</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Título da tarefa"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <div style={styles.actions}>
            <button type="button" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
  },
  modal: {
    background: "#fff",
    padding: "16px",
    width: "300px",
    margin: "100px auto",
    borderRadius: "8px",
  },
  actions: {
    marginTop: "12px",
    display: "flex",
    justifyContent: "space-between",
  },
};

export default TaskModal;
