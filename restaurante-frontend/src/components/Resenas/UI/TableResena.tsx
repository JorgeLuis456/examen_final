
import { useEffect, useState } from "react";
import axios from "axios";
import type { Resena } from "../Types/ResenaTypes";
import ModalResena from "./ModalResena";

const TableResena: React.FC = () => {
  const [resenas, setResenas] = useState<Resena[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedResena, setSelectedResena] = useState<Resena | undefined>(undefined);

  const fetchResenas = async () => {
    const res = await axios.get<Resena[]>("http://localhost:3001/resenas");
    setResenas(res.data);
  };

  const handleEdit = (resena: Resena) => {
    setSelectedResena(resena);
    setModalOpen(true);
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    await axios.delete(`http://localhost:3001/resenas/${id}`);
    fetchResenas();
  };

  useEffect(() => {
    fetchResenas();
  }, []);

  const buttonStyle: React.CSSProperties = {
    padding: "10px 15px",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
    border: "none",
    color: "#3B200B",
    transition: "all 0.3s ease",
  };

  const editButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    background: "linear-gradient(90deg, #ffb300, #ffdd77, #ffb300)",
    animation: "buttonPulse 2s infinite",
    marginRight: "8px",
  };

  const deleteButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: "#fff",
    border: "2px solid #3B200B",
  };

  const tableStyle: React.CSSProperties = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  };

  const thTdStyle: React.CSSProperties = {
    border: "1px solid #e2b773",
    padding: "10px",
    textAlign: "left",
  };

  const thStyle: React.CSSProperties = {
    ...thTdStyle,
    backgroundColor: "#ffdf80",
    color: "#3B200B",
    fontWeight: 600,
  };

  return (
    <div style={{ padding: "20px" }}>
      <style>
        {`
          @keyframes buttonPulse {
            0%,100% { transform: scale(1); box-shadow: 0 0 10px #ffb300; }
            50% { transform: scale(1.08); box-shadow: 0 0 25px #ffdd77; }
          }
        `}
      </style>

      <button
        style={editButtonStyle}
        onClick={() => { setSelectedResena(undefined); setModalOpen(true); }}
      >
        Agregar Reseña
      </button>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Usuario</th>
            <th style={thStyle}>Plato</th>
            <th style={thStyle}>Puntuación</th>
            <th style={thStyle}>Comentario</th>
            <th style={thStyle}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {resenas.map((resena) => (
            <tr key={resena.id} style={{ backgroundColor: "#fffbe6" }}>
              <td style={thTdStyle}>{resena.id}</td>
              <td style={thTdStyle}>{resena.usuario?.nombre}</td>
              <td style={thTdStyle}>{resena.plato?.nombre}</td>
              <td style={thTdStyle}>{resena.puntuacion}</td>
              <td style={thTdStyle}>{resena.comentario}</td>
              <td style={thTdStyle}>
                <button style={editButtonStyle} onClick={() => handleEdit(resena)}>Editar</button>
                <button
                  style={deleteButtonStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ffedd5")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
                  onClick={() => handleDelete(resena.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalOpen && (
        <ModalResena
          resena={selectedResena}
          onClose={() => setModalOpen(false)}
          onSave={fetchResenas}
        />
      )}
    </div>
  );
};

export default TableResena;
