function Button({ children, onClick }) {
  return (
    <button style={styles.button} onClick={onClick}>
      {children}
    </button>
  );
}

const styles = {
  button: {
    padding: "10px 16px",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Button;
