import { useState } from "react";
import Navbar from "./components/Navbar";
import NotificationCard from "./components/NotificationCard";

function App() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Message",
      description: "You received a new notification.",
    },
  ]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addNotification = () => {
    if (title === "" || description === "") {
      alert("Please fill all fields");
      return;
    }

    const newNotification = {
      id: Date.now(),
      title: title,
      description: description,
    };

    setNotifications([...notifications, newNotification]);

    setTitle("");
    setDescription("");
  };

  const deleteNotification = (id) => {
    const updatedNotifications = notifications.filter(
      (item) => item.id !== id
    );

    setNotifications(updatedNotifications);
  };

  return (
    <div>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Notifications ({notifications.length})</h1>

        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            marginBottom: "10px",
          }}
        />

        <br />

        <textarea
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="4"
          cols="40"
        />

        <br /><br />

        <button onClick={addNotification}>
          Add Notification
        </button>

        {notifications.map((item) => (
          <NotificationCard
            key={item.id}
            title={item.title}
            description={item.description}
            onDelete={() => deleteNotification(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;