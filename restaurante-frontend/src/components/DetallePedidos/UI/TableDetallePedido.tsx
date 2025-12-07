
import { useEffect, useState } from "react";
import axios from "axios";
import type { DetallePedido } from "../Types/DetallePedidoTypes";
import ModalDetallePedido from "./ModalDetallePedido";

const TableDetallePedido: React.FC = () => {
  const [detalles, setDetalles] = useState<DetallePedido[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDetalle, setSelectedDetalle] = useState<DetallePedido | undefined>(undefined);

  const fetchDetalles = async () => {
    try {
      const res = await axios.get<DetallePedido[]>("http://localhost:3001/detalle-pedidos");
      setDetalles(res.data);
    } catch (error) {
      console.error("Error cargando detalles de pedidos", error);
    }
  };

  const handleEdit = (detalle: DetallePedido) => {
    setSelectedDetalle(detalle);
    setModalOpen(true);
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    try {
      await axios.delete(`http://localhost:3001/detalle-pedidos/${id}`);
      fetchDetalles();
    } catch (error) {
      console.error("Error eliminando detalle de pedido", error);
    }
  };

  useEffect(() => {
    fetchDetalles();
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
        onClick={() => { setSelectedDetalle(undefined); setModalOpen(true); }}
      >
        Agregar Detalle
      </button>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>ID Pedido</th>
            <th style={thStyle}>Plato</th>
            <th style={thStyle}>Cantidad</th>
            <th style={thStyle}>Subtotal</th>
            <th style={thStyle}>Nota</th>
            <th style={thStyle}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {detalles.map((detalle) => (
            <tr key={detalle.id} style={{ backgroundColor: "#fffbe6" }}>
              <td style={thTdStyle}>{detalle.id}</td>
              <td style={thTdStyle}>{detalle.pedido?.id}</td>
              <td style={thTdStyle}>{detalle.plato?.nombre}</td>
              <td style={thTdStyle}>{detalle.cantidad}</td>
              <td style={thTdStyle}>{detalle.subtotal}</td>
              <td style={thTdStyle}>{detalle.nota || "-"}</td>
              <td style={thTdStyle}>
                <button style={editButtonStyle} onClick={() => handleEdit(detalle)}>Editar</button>
                <button
                  style={deleteButtonStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ffedd5")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
                  onClick={() => handleDelete(detalle.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalOpen && (
        <ModalDetallePedido
          detalle={selectedDetalle}
          onClose={() => setModalOpen(false)}
          onSave={fetchDetalles}
        />
      )}
    </div>
  );
};

export default TableDetallePedido;
