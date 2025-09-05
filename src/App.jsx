import { useState } from "react";
import "./App.css";
import Login from "./components/Login";
import Registro from "./components/Registro";
import Calculadora from "./components/Calculadora";

function App() {
  const [pagina, setPagina] = useState("login");

  return (
    <div className="app-container">
      {/* Navbar */}
      <div className="navbar">
        <button onClick={() => setPagina("login")}>Login</button>
        <button onClick={() => setPagina("registro")}>Registro</button>
        <button onClick={() => setPagina("calculadora")}>Calculadora</button>
      </div>

      {/* Contenido dinámico */}
      {pagina === "login" && <Login />}
      {pagina === "registro" && <Registro />}
      {pagina === "calculadora" && <Calculadora />}
    </div>
  );
}

export default App;
