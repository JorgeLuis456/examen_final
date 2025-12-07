
import { useEffect, useState } from "react";
import {
  FaUser,
  FaUtensils,
  FaUserShield,
  FaTags,
  FaReceipt,
  FaList,
  FaStar,
  FaSignOutAlt,
} from "react-icons/fa";
import TableUsuario from "./components/Usuarios/UI/TableUsuario";
import TablePlato from "./components/Platos/UI/TablePlato";
import TableRol from "./components/Roles/UI/TableRol";
import TableCategoria from "./components/Categorias/UI/TableCategoria";
import TablePedido from "./components/Pedidos/UI/TablePedido";
import TableDetallePedido from "./components/DetallePedidos/UI/TableDetallePedido";
import TableResena from "./components/Resenas/UI/TableResena";
import Login from "./Login";
import "./styles/global.css";

type Module =
  | "Usuarios"
  | "Platos"
  | "Roles"
  | "Categorias"
  | "Pedidos"
  | "DetallePedidos"
  | "Resenas";

const moduleIcons: Record<Module, JSX.Element> = {
  Usuarios: <FaUser />,
  Platos: <FaUtensils />,
  Roles: <FaUserShield />,
  Categorias: <FaTags />,
  Pedidos: <FaReceipt />,
  DetallePedidos: <FaList />,
  Resenas: <FaStar />,
};

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<Module>("Usuarios");
  const [token, setToken] = useState<string | null>(null);
  const [rol, setRol] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRol = localStorage.getItem("rol");
    if (storedToken && storedRol) {
      setToken(storedToken);
      setRol(storedRol);
    }

    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (newToken: string, newRol: string) => {
    setToken(newToken);
    setRol(newRol);
    localStorage.setItem("token", newToken);
    localStorage.setItem("rol", newRol);
  };

  if (!token) return <Login onLogin={handleLogin} />;

  const renderModule = () => {
    switch (activeModule) {
      case "Usuarios":
        return rol === "Administrador" || rol === "Cajero" ? <TableUsuario /> : <div>No tienes permiso</div>;
      case "Platos":
        return rol === "Administrador" || rol === "Encargado de cocina" ? <TablePlato /> : <div>No tienes permiso</div>;
      case "Roles":
        return rol === "Administrador" ? <TableRol /> : <div>No tienes permiso</div>;
      case "Categorias":
        return rol === "Administrador" || rol === "Encargado de cocina" ? <TableCategoria /> : <div>No tienes permiso</div>;
      case "Pedidos":
        return rol === "Administrador" || rol === "Cajero" ? <TablePedido /> : <div>No tienes permiso</div>;
      case "DetallePedidos":
        return rol === "Administrador" || rol === "Cajero" ? <TableDetallePedido /> : <div>No tienes permiso</div>;
      case "Resenas":
        return rol === "Administrador" || rol === "Cajero" || rol === "Encargado de cocina" ? <TableResena /> : <div>No tienes permiso</div>;
      default:
        return <div>Seleccione un módulo</div>;
    }
  };

  const moduleColors: Record<Module, string> = {
    Usuarios: "#ffe0b2",
    Platos: "#c8e6c9",
    Roles: "#bbdefb",
    Categorias: "#d1c4e9",
    Pedidos: "#fff9c4",
    DetallePedidos: "#ffccbc",
    Resenas: "#f8bbd0",
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "250px",
          background: "linear-gradient(180deg, #ffb300, #ffdd77)",
          padding: "25px 20px",
          boxShadow: "3px 0 15px rgba(0,0,0,0.15)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h1 style={{ color: "#3B200B", textAlign: "center", marginBottom: "40px", fontSize: "1.4rem", fontWeight: "bold" }}>
            CHURRASQUERÍA "LAS GUINDAS"
          </h1>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {Object.keys(moduleIcons).map((mod) => (
              <li
                key={mod}
                onClick={() => setActiveModule(mod as Module)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "12px 10px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  backgroundColor: activeModule === mod ? "#fffbe6" : "transparent",
                  color: "#3B200B",
                  fontWeight: activeModule === mod ? "bold" : "500",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#fff3c4")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = activeModule === mod ? "#fffbe6" : "transparent")}
              >
                <span style={{ marginRight: "10px" }}>{moduleIcons[mod as Module]}</span>
                {mod}
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => {
            setToken(null);
            setRol(null);
            localStorage.removeItem("token");
            localStorage.removeItem("rol");
          }}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "#3B200B",
            color: "#ffdd77",
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#5a2d00")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#3B200B")}
        >
          <FaSignOutAlt style={{ marginRight: "8px" }} /> Cerrar sesión
        </button>
      </aside>

      {/* Main content con imagen de fondo */}
      <main
        style={{
          flex: 1,
          padding: "30px",
          minHeight: "100vh",
          backgroundImage: `url("https://cloudfront-us-east-1.images.arcpublishing.com/eluniversal/ULI5VKYTQRCGTH23BIIVRKBTXE.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "relative",
        }}
      >
        {/* Overlay para que los textos sean legibles */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255, 251, 230, 0.85)",
            zIndex: 0,
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          {/* Welcome Card */}
          <div
            style={{
              backgroundColor: moduleColors[activeModule],
              borderRadius: "15px",
              padding: "25px",
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              marginBottom: "30px",
              animation: "fadeIn 0.5s ease",
            }}
          >
            <h1 style={{ fontSize: "1.8rem", marginBottom: "10px", color: "#3B200B", fontWeight: "bold" }}>
              BIENVENIDO AL SISTEMA DE GESTIÓN
            </h1>
            <p style={{ fontSize: "1.2rem", color: "#3B200B", fontWeight: "500" }}>
              CHURRASQUERÍA "LAS GUINDAS"
            </p>
            <p style={{ fontSize: "1rem", color: "#3B200B", marginTop: "10px" }}>
              Rol: {rol} | Hora actual: {currentTime.toLocaleTimeString()}
            </p>
          </div>

          {/* Active module */}
          <div
            style={{
              backgroundColor: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              animation: "fadeIn 0.5s ease",
            }}
          >
            {renderModule()}
          </div>

          <style>
            {`
              @keyframes fadeIn {
                0% { opacity: 0; transform: translateY(10px); }
                100% { opacity: 1; transform: translateY(0); }
              }
            `}
          </style>
        </div>
      </main>
    </div>
  );
};

export default App;
