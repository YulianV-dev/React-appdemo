import { useState } from "react";
import "./Registro.css";

function Registro() {
  const [form, setForm] = useState({ nombre: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Usuario registrado: ${form.nombre}, ${form.email}`);
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Registro de Usuario</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="nombre" placeholder="Nombre" onChange={handleChange} />
          <input type="email" name="email" placeholder="Correo" onChange={handleChange} />
          <input type="password" name="password" placeholder="Contraseña" onChange={handleChange} />
          <button type="submit">Registrar</button>
        </form>
      </div>
    </div>
  );
}

export default Registro;
