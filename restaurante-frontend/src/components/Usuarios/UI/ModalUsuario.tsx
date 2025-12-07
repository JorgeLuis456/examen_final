
import { useState, useEffect } from "react";
import axios from "axios";
import type { Usuario } from "../Types/UsuarioTypes";

interface ModalUsuarioProps {
  usuario?: Usuario;
  onClose: () => void;
  onSave: () => void;
}

interface Rol {
  id: string;
  nombre: string;
}

const ModalUsuario: React.FC<ModalUsuarioProps> = ({ usuario, onClose, onSave }) => {
  const [nombre, setNombre] = useState(usuario?.nombre || "");
  const [correo, setCorreo] = useState(usuario?.correo || "");
  const [password, setPassword] = useState(usuario?.password || "");
  const [rol_id, setRolId] = useState(usuario?.rol.nombre || "");
  const [roles, setRoles] = useState<Rol[]>([]);
  const [animarSalida, setAnimarSalida] = useState(false);

  useEffect(() => {
    const fetchRoles = async () => {
      const res = await axios.get("http://localhost:3001/roles");
      setRoles(res.data);
    };
    fetchRoles();
  }, []);

  const handleSubmit = async () => {
    if (!nombre || !correo) return alert("Completa todos los campos");
    try {
      const data = { nombre, correo, password, rol_id };
      if (usuario?.id) {
        await axios.put(`http://localhost:3001/usuarios/${usuario.id}`, data);
      } else {
        await axios.post("http://localhost:3001/usuarios", data);
      }
      cerrarConAnimacion();
      onSave();
    } catch (error) {
      console.error("Error guardando usuario", error);
    }
  };

  const cerrarConAnimacion = () => {
    setAnimarSalida(true);
    setTimeout(() => {
      setAnimarSalida(false);
      onClose();
    }, 600);
  };

  const modalAnimacion = animarSalida
    ? { animation: "exitZoom 0.6s ease forwards" }
    : { animation: "enterPop 1.0s cubic-bezier(0.175, 0.885, 0.32, 1.275)" };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    boxSizing: "border-box", // importante para simetría
    padding: "10px",
    borderRadius: "8px",
    border: "2px solid #e2b773",
    backgroundColor: "#fff",
    fontSize: "0.95rem",
    transition: "0.3s",
    boxShadow: "inset 0 2px 5px rgba(0,0,0,0.05)",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontWeight: 600,
    color: "#3B200B",
    marginBottom: "4px",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        perspective: "1500px",
      }}
    >
      <style>
        {`
          @keyframes enterPop {
            0% { transform: scale(0.4) rotateX(-90deg); opacity: 0; filter: brightness(0.5); }
            60% { transform: scale(1.1) rotateX(10deg); opacity: 1; filter: brightness(1.3); }
            100% { transform: scale(1) rotateX(0deg); filter: brightness(1); }
          }
          @keyframes exitZoom {
            0% { transform: scale(1) rotateX(0deg); opacity: 1; }
            100% { transform: scale(0.5) rotateX(90deg); opacity: 0; }
          }
          @keyframes buttonPulse {
            0%,100% { transform: scale(1); box-shadow: 0 0 10px #ffb300; }
            50% { transform: scale(1.08); box-shadow: 0 0 25px #ffdd77; }
          }
        `}
      </style>

      <div
        style={{
          position: "relative",
          background: "linear-gradient(145deg, #fff6d6, #ffe9b3)",
          padding: "35px",
          borderRadius: "20px",
          border: "3px solid #5c3b09",
          width: "440px",
          transformStyle: "preserve-3d",
          boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
          ...modalAnimacion,
          zIndex: 1,
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#3B200B",
            fontSize: "1.9rem",
            textShadow: "2px 2px 8px #facc15",
            marginBottom: "22px",
            fontWeight: "bold",
            letterSpacing: "0.5px",
          }}
        >
          {usuario ? "Editar Usuario" : "Crear Usuario"}
        </h2>

        {[
          { label: "Nombre", value: nombre, setter: setNombre, type: "text" },
          { label: "Correo", value: correo, setter: setCorreo, type: "email" },
          { label: "Contraseña", value: password, setter: setPassword, type: "password" },
        ].map((f) => (
          <div key={f.label} style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>{f.label}:</label>
            <input
              type={f.type}
              value={f.value}
              onChange={(e) => f.setter(e.target.value)}
              style={inputStyle}
              onFocus={(e) => (e.target.style.border = "2px solid #ffb300")}
              onBlur={(e) => (e.target.style.border = "2px solid #e2b773")}
            />
          </div>
        ))}

        <div style={{ marginBottom: "15px" }}>
          <label style={labelStyle}>Rol:</label>
          <select
            value={rol_id}
            onChange={(e) => setRolId(e.target.value)}
            style={inputStyle}
          >
            <option value="">Seleccione un rol</option>
            {roles.map((rol) => (
              <option key={rol.id} value={rol.id}>{rol.nombre}</option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", gap: "15px", marginTop: "25px" }}>
          <button
            onClick={cerrarConAnimacion}
            style={{
              flex: 1,
              backgroundColor: "#fff",
              color: "#3B200B",
              border: "2px solid #3B200B",
              padding: "10px",
              borderRadius: "10px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ffedd5")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
          >
            Cancelar
          </button>

          <button
            onClick={handleSubmit}
            style={{
              flex: 1,
              background: "linear-gradient(90deg, #ffb300, #ffdd77, #ffb300)",
              color: "#3B200B",
              border: "none",
              padding: "10px",
              borderRadius: "10px",
              fontWeight: "bold",
              cursor: "pointer",
              animation: "buttonPulse 2s infinite",
              transition: "all 0.3s ease",
            }}
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalUsuario;
