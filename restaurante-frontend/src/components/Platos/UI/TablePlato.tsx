
import { useEffect, useState } from "react";
import axios from "axios";
import type { Plato } from "../Types/PlatoTypes";
import ModalPlato from "./ModalPlato";

const TablePlato: React.FC = () => {
  const [platos, setPlatos] = useState<Plato[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlato, setSelectedPlato] = useState<Plato | undefined>(undefined);

  const fetchPlatos = async () => {
    const res = await axios.get<Plato[]>("http://localhost:3001/platos");
    setPlatos(res.data);
  };

  const handleEdit = (plato: Plato) => {
    setSelectedPlato(plato);
    setModalOpen(true);
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    await axios.delete(`http://localhost:3001/platos/${id}`);
    fetchPlatos();
  };

  useEffect(() => {
    fetchPlatos();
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
    backgroundColor: "#ffdf80", // fila principal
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
        onClick={() => { setSelectedPlato(undefined); setModalOpen(true); }}
      >
        Crear Plato
      </button>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Nombre</th>
            <th style={thStyle}>Descripción</th>
            <th style={thStyle}>Precio</th>
            <th style={thStyle}>Disponible</th>
            <th style={thStyle}>Categoría</th>
            <th style={thStyle}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {platos.map((plato) => (
            <tr key={plato.id} style={{ backgroundColor: "#fffbe6" }}>
              <td style={thTdStyle}>{plato.id}</td>
              <td style={thTdStyle}>{plato.nombre}</td>
              <td style={thTdStyle}>{plato.descripcion}</td>
              <td style={thTdStyle}>{plato.precio}</td>
              <td style={thTdStyle}>{plato.disponible ? "Sí" : "No"}</td>
              <td style={thTdStyle}>{plato.categoria?.nombre}</td>
              <td style={thTdStyle}>
                <button style={editButtonStyle} onClick={() => handleEdit(plato)}>Editar</button>
                <button
                  style={deleteButtonStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ffedd5")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
                  onClick={() => handleDelete(plato.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalOpen && (
        <ModalPlato
          plato={selectedPlato}
          onClose={() => setModalOpen(false)}
          onSave={fetchPlatos}
        />
      )}
    </div>
  );
};

export default TablePlato;
