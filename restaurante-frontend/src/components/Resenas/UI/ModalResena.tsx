
import { useState, useEffect } from "react";
import axios from "axios";
import type { Resena } from "../Types/ResenaTypes";

interface Usuario {
  id: number;
  nombre: string;
}

interface Plato {
  id: number;
  nombre: string;
}

interface ModalResenaProps {
  resena?: Resena;
  onClose: () => void;
  onSave: () => void;
}

const ModalResena: React.FC<ModalResenaProps> = ({ resena, onClose, onSave }) => {
  const [usuarioId, setUsuarioId] = useState(resena?.usuario?.id || 0);
  const [platoId, setPlatoId] = useState(resena?.plato?.id || 0);
  const [puntuacion, setPuntuacion] = useState(resena?.puntuacion || 1);
  const [comentario, setComentario] = useState(resena?.comentario || "");

  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [platos, setPlatos] = useState<Plato[]>([]);
  const [animarSalida, setAnimarSalida] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usuariosRes, platosRes] = await Promise.all([
          axios.get("http://localhost:3001/usuarios"),
          axios.get("http://localhost:3001/platos"),
        ]);
        setUsuarios(usuariosRes.data);
        setPlatos(platosRes.data);

        if (!resena) {
          if (usuariosRes.data.length > 0) setUsuarioId(usuariosRes.data[0].id);
          if (platosRes.data.length > 0) setPlatoId(platosRes.data[0].id);
        }
      } catch (error) {
        console.error("Error cargando usuarios o platos", error);
      }
    };
    fetchData();
  }, [resena]);

  const handleSubmit = async () => {
    if (!usuarioId || !platoId) return alert("Selecciona usuario y plato");
    try {
      const data = {
        usuario: { id: usuarioId },
        plato: { id: platoId },
        puntuacion,
        comentario,
      };
      if (resena?.id) {
        await axios.put(`http://localhost:3001/resenas/${resena.id}`, data);
      } else {
        await axios.post("http://localhost:3001/resenas", data);
      }
      cerrarConAnimacion();
      onSave();
    } catch (error) {
      console.error("Error guardando reseña", error);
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
    boxSizing: "border-box",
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
          {resena ? "Editar Reseña" : "Agregar Reseña"}
        </h2>

        <div style={{ marginBottom: "15px" }}>
          <label style={labelStyle}>Usuario:</label>
          <select
            value={usuarioId}
            onChange={(e) => setUsuarioId(Number(e.target.value))}
            style={inputStyle}
          >
            {usuarios.map((u) => (
              <option key={u.id} value={u.id}>
                {u.nombre}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={labelStyle}>Plato:</label>
          <select
            value={platoId}
            onChange={(e) => setPlatoId(Number(e.target.value))}
            style={inputStyle}
          >
            {platos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={labelStyle}>Puntuación (1-5):</label>
          <input
            type="number"
            min={1}
            max={5}
            value={puntuacion}
            onChange={(e) => setPuntuacion(Number(e.target.value))}
            style={inputStyle}
            onFocus={(e) => (e.target.style.border = "2px solid #ffb300")}
            onBlur={(e) => (e.target.style.border = "2px solid #e2b773")}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={labelStyle}>Comentario:</label>
          <textarea
            placeholder="Comentario"
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            style={{ ...inputStyle, height: "80px", resize: "none" }}
            onFocus={(e) => (e.target.style.border = "2px solid #ffb300")}
            onBlur={(e) => (e.target.style.border = "2px solid #e2b773")}
          />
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

export default ModalResena;

