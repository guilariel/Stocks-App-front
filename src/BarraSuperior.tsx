import { useContext } from "react";
import logo from "./assets/Logo moderno de Inve$tor.png";
import { UserContext } from "./UserProvider";
import { useNavigate } from "react-router-dom";

const BarraSuperior = () => {
  const context = useContext(UserContext);
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-3">
      {/* Logo */}
      <button
        className="navbar-brand btn p-0 border-0"
        onClick={() => navigate("/home")}
        style={{ cursor: "pointer" }}
      >
        <img src={logo} alt="Logo" style={{ height: "50px" }} />
      </button>

      {/* Botón hamburguesa */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarContent"
        aria-controls="navbarContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Contenido Navbar */}
      <div className="collapse navbar-collapse" id="navbarContent">

        {/* Navegación principal */}
        <ul className="navbar-nav ms-3">
          <li className="nav-item">
            <button className="nav-link btn" onClick={() => navigate("/home")}>
              Inicio
            </button>
          </li>

          <li className="nav-item">
            <button className="nav-link btn" onClick={() => navigate("/possessions")}>
              Acciones
            </button>
          </li>
        </ul>

        {/* Perfil + Funds */}
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <button className="nav-link btn" onClick={() => navigate("/")}>
              Perfil: <strong>{context?.user}</strong>
            </button>
          </li>

          <li className="nav-item">
            <button className="nav-link btn" onClick={() => navigate("/funds")}>
              Fondos: <strong>{context?.funds}</strong>
            </button>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default BarraSuperior;
