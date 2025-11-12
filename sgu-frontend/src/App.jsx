import { useEffect, useRef, useState } from "react";
import UsersTable from "./components/UsersTable.jsx";
import UserForm from "./components/UserForm.jsx";
import {
  findAllUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./api/user.api.js";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    id: null,
    name: "",
    lastname: "",
    surname: "",
    email: "",
    password: "",
    status: true,
  });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);
    setError(null);
    try {
      const raw = await findAllUsers();
      const list = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.data)
        ? raw.data
        : [];
      setUsers(list);
    } catch (e) {
      setError(e.message || "Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  }

  function openCreate() {
    setForm({
      id: null,
      name: "",
      lastname: "",
      surname: "",
      email: "",
      password: "",
      status: true,
    });
    setShowModal(true);
  }

  function openEdit(user) {
    setForm({
      id: user.id ?? null,
      name: user.name ?? "",
      lastname: user.lastname ?? "",
      surname: user.surname ?? "",
      email: user.email ?? "",
      password: "",
      status: user.status ?? true,
    });
    setShowModal(true);
  }

  async function saveForm(e) {
    e.preventDefault();
    try {
      if (form.id == null) {
        await createUser(form);
      } else {
        await updateUser(form);
      }
      setShowModal(false);
      await loadUsers();
    } catch (e2) {
      alert(e2.message || "Error al guardar");
    }
  }

  async function removeUser(user) {
    if (!confirm(`¿Eliminar a ${user.name}?`)) return;
    try {
      await deleteUser(user);
      await loadUsers();
    } catch (e) {
      alert(e.message || "Error al eliminar");
    }
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>Gestión de Usuarios</h1>
        <button className="btn-primary" onClick={openCreate}>
          + Nuevo Usuario
        </button>
      </header>

      <UsersTable
        users={users}
        loading={loading}
        error={error}
        onEdit={openEdit}
        onDelete={removeUser}
      />

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <UserForm
              form={form}
              setForm={setForm}
              onSubmit={saveForm}
              onCancel={() => setShowModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
