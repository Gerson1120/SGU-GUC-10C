export default function UsersTable({ users, loading, onEdit, onDelete, error }) {
  return (
    <div className="table-container">
      {error && <div className="error-box">{error}</div>}

      {loading ? (
        <div className="loading">Cargando...</div>
      ) : users.length === 0 ? (
        <div className="no-data">Sin usuarios registrados</div>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Apellido Paterno</th>
              <th>Apellido Materno</th>
              <th>Email</th>
              <th>Activo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.lastname}</td>
                <td>{u.surname}</td>
                <td>{u.email}</td>
                <td>
                  <span className={`status ${u.status ? "active" : "inactive"}`}>
                    {u.status ? "Sí" : "No"}
                  </span>
                </td>
                <td>
                  <button className="btn-edit" onClick={() => onEdit(u)}>
                    Editar
                  </button>
                  <button className="btn-delete" onClick={() => onDelete(u)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
