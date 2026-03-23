import { useState } from "react";
import axios from "axios";

const API = "https://jsonplaceholder.typicode.com/users";

export default function UserManagementSystem() {
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({ name: "", email: "", phone: "" });

  const getUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  const handleEdit = (user, index) => {
    setEditIndex(index);
    setEditData({ name: user.name, email: user.email, phone: user.phone });
  };

  const handleSave = async (id) => {
    await axios.put(`${API}/${id}`, editData);
    const updated = [...users];
    updated[editIndex] = { ...updated[editIndex], ...editData };
    setUsers(updated);
    setEditIndex(null);
  };

  const handleCancel = () => {
    setEditIndex(null);
  };

  const handleDelete = async (id, index) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    await axios.delete(`${API}/${id}`);
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center" }}>User Management System</h2>

      <button onClick={getUsers} style={btn("#3498db")}>Load Users</button>

      <table style={tableStyle}>
        <thead style={{ background: "#3498db", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u, i) => (
            <tr key={u.id} style={{ textAlign: "center" }}>
              <td>{u.id}</td>

              <td>
                {editIndex === i ? (
                  <input value={editData.name} onChange={e => setEditData({ ...editData, name: e.target.value })} />
                ) : u.name}
              </td>

              <td>
                {editIndex === i ? (
                  <input value={editData.email} onChange={e => setEditData({ ...editData, email: e.target.value })} />
                ) : u.email}
              </td>

              <td>
                {editIndex === i ? (
                  <input value={editData.phone} onChange={e => setEditData({ ...editData, phone: e.target.value })} />
                ) : u.phone}
              </td>

              <td>
                {editIndex === i ? (
                  <>
                    <button onClick={() => handleSave(u.id)} style={btn("#2ecc71")}>Save</button>
                    <button onClick={handleCancel} style={btn("#95a5a6")}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(u, i)} style={btn("#2980b9")}>Edit</button>
                    <button onClick={() => handleDelete(u.id, i)} style={btn("#e74c3c")}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "20px",
  background: "white"
};

const btn = (color) => ({
  background: color,
  color: "white",
  border: "none",
  padding: "6px 12px",
  margin: "3px",
  borderRadius: "5px",
  cursor: "pointer"
});
