export default function UserForm({ form, setForm, onSubmit, onCancel }) {
  return (
    <form className="user-form" onSubmit={onSubmit}>
      <h2>{form.id == null ? "Nuevo Usuario" : `Editar Usuario #${form.id}`}</h2>

      <div className="form-grid">
        <label>
          Nombre
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </label>

        <label>
          Apellido paterno
          <input
            value={form.lastname}
            onChange={(e) => setForm({ ...form, lastname: e.target.value })}
            required
          />
        </label>

        <label>
          Apellido materno
          <input
            value={form.surname}
            onChange={(e) => setForm({ ...form, surname: e.target.value })}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required={form.id == null}
          />
        </label>

        <label className="switch">
          <input
            type="checkbox"
            checked={!!form.status}
            onChange={(e) => setForm({ ...form, status: e.target.checked })}
          />
          <span className="slider"></span>
          <span className="switch-label">Activo</span>
        </label>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn-save">
          {form.id == null ? "Crear" : "Guardar"}
        </button>
      </div>
    </form>
  );
}
