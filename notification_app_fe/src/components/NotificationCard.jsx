function NotificationCard({ title, description, onDelete }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginTop: "15px",
        borderRadius: "10px",
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>

      <button onClick={onDelete}>
        Delete
      </button>
    </div>
  );
}

export default NotificationCard;