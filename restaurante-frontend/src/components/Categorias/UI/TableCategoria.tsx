
import { useEffect, useState } from "react";
import axios from "axios";
import type { Categoria } from "../Types/CategoriaTypes";
import ModalCategoria from "./ModalCategoria";

const TableCategoria: React.FC = () => {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategoria, setSelectedCategoria] = useState<Categoria | undefined>(undefined);

  const fetchCategorias = async () => {
    const res = await axios.get<Categoria[]>("http://localhost:3001/categorias");
    setCategorias(res.data);
  };

  const handleEdit = (categoria: Categoria) => {
    setSelectedCategoria(categoria);
    setModalOpen(true);
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    await axios.delete(`http://localhost:3001/categorias/${id}`);
    fetchCategorias();
  };

  useEffect(() => {
    fetchCategorias();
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
        onClick={() => { setSelectedCategoria(undefined); setModalOpen(true); }}
      >
        Crear Categoría
      </button>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Nombre</th>
            <th style={thStyle}>Descripción</th>
            <th style={thStyle}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map((categoria) => (
            <tr key={categoria.id} style={{ backgroundColor: "#fffbe6" }}>
              <td style={thTdStyle}>{categoria.id}</td>
              <td style={thTdStyle}>{categoria.nombre}</td>
              <td style={thTdStyle}>{categoria.descripcion}</td>
              <td style={thTdStyle}>
                <button style={editButtonStyle} onClick={() => handleEdit(categoria)}>Editar</button>
                <button
                  style={deleteButtonStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ffedd5")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
                  onClick={() => handleDelete(categoria.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalOpen && (
        <ModalCategoria
          categoria={selectedCategoria}
          onClose={() => setModalOpen(false)}
          onSave={fetchCategorias}
        />
      )}
    </div>
  );
};

export default TableCategoria;
