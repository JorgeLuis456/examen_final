
import { useEffect, useState } from "react";
import axios from "axios";
import type { Pedido } from "../Types/PedidoTypes";
import ModalPedido from "./ModalPedido";

const TablePedido: React.FC = () => {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPedido, setSelectedPedido] = useState<Pedido | undefined>(undefined);

  const fetchPedidos = async () => {
    const res = await axios.get<Pedido[]>("http://localhost:3001/pedidos");
    setPedidos(res.data);
  };

  const handleEdit = (pedido: Pedido) => {
    setSelectedPedido(pedido);
    setModalOpen(true);
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    await axios.delete(`http://localhost:3001/pedidos/${id}`);
    fetchPedidos();
  };

  useEffect(() => {
    fetchPedidos();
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
        onClick={() => { setSelectedPedido(undefined); setModalOpen(true); }}
      >
        Crear Pedido
      </button>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Usuario</th>
            <th style={thStyle}>Subtotal</th>
            <th style={thStyle}>Total</th>
            <th style={thStyle}>Método Pago</th>
            <th style={thStyle}>Estado</th>
            <th style={thStyle}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id} style={{ backgroundColor: "#fffbe6" }}>
              <td style={thTdStyle}>{pedido.id}</td>
              <td style={thTdStyle}>{pedido.usuario?.nombre}</td>
              <td style={thTdStyle}>{pedido.subtotal}</td>
              <td style={thTdStyle}>{pedido.total}</td>
              <td style={thTdStyle}>{pedido.metodo_pago}</td>
              <td style={thTdStyle}>{pedido.estado}</td>
              <td style={thTdStyle}>
                <button style={editButtonStyle} onClick={() => handleEdit(pedido)}>Editar</button>
                <button
                  style={deleteButtonStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ffedd5")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
                  onClick={() => handleDelete(pedido.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalOpen && (
        <ModalPedido
          pedido={selectedPedido}
          onClose={() => setModalOpen(false)}
          onSave={fetchPedidos}
        />
      )}
    </div>
  );
};

export default TablePedido;
