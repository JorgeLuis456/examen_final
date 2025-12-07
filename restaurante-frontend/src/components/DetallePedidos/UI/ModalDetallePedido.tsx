
import { useState, useEffect } from "react";
import axios from "axios";
import type { DetallePedido } from "../Types/DetallePedidoTypes";

interface Pedido {
  id: number;
  usuarioNombre?: string;
}

interface Plato {
  id: number;
  nombre: string;
  precio: number;
}

interface ModalDetallePedidoProps {
  detalle?: DetallePedido;
  onClose: () => void;
  onSave: () => void;
}

const ModalDetallePedido: React.FC<ModalDetallePedidoProps> = ({ detalle, onClose, onSave }) => {
  const [pedidoId, setPedidoId] = useState(detalle?.pedido_id || 0);
  const [platoId, setPlatoId] = useState(detalle?.plato_id || 0);
  const [cantidad, setCantidad] = useState(detalle?.cantidad || 1);
  const [subtotal, setSubtotal] = useState(detalle?.subtotal || 0);
  const [nota, setNota] = useState(detalle?.nota || "");

  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [platos, setPlatos] = useState<Plato[]>([]);
  const [animarSalida, setAnimarSalida] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pedidosRes = await axios.get("http://localhost:3001/pedidos");
        setPedidos(pedidosRes.data);

        const platosRes = await axios.get("http://localhost:3001/platos");
        setPlatos(platosRes.data);

        if (!detalle && pedidosRes.data.length > 0) setPedidoId(pedidosRes.data[0].id);
        if (!detalle && platosRes.data.length > 0) setPlatoId(platosRes.data[0].id);
      } catch (error) {
        console.error("Error cargando pedidos o platos", error);
      }
    };
    fetchData();
  }, [detalle]);

  // Calcular subtotal automáticamente
  useEffect(() => {
    const platoSeleccionado = platos.find((p) => p.id === platoId);
    if (platoSeleccionado) {
      setSubtotal(platoSeleccionado.precio * cantidad);
    }
  }, [platoId, cantidad, platos]);

  const handleSubmit = async () => {
    try {
      const data: DetallePedido = {
        pedido_id: pedidoId,
        plato_id: platoId,
        cantidad,
        subtotal,
        nota,
      };

      if (detalle?.id) {
        await axios.put(`http://localhost:3001/detalle-pedidos/${detalle.id}`, data);
      } else {
        await axios.post("http://localhost:3001/detalle-pedidos", data);
      }

      cerrarConAnimacion();
      onSave();
    } catch (error) {
      console.error("Error guardando detalle de pedido", error);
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
          {detalle ? "Editar Detalle de Pedido" : "Agregar Detalle de Pedido"}
        </h2>

        <div style={{ marginBottom: "15px" }}>
          <label style={labelStyle}>Pedido:</label>
          <select
            value={pedidoId}
            onChange={(e) => setPedidoId(Number(e.target.value))}
            style={inputStyle}
          >
            {pedidos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.usuarioNombre || `Pedido #${p.id}`}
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
            {platos.map((pl) => (
              <option key={pl.id} value={pl.id}>
                {pl.nombre} (Bs. {pl.precio})
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={labelStyle}>Cantidad:</label>
          <input
            type="number"
            min={1}
            value={cantidad}
            onChange={(e) => setCantidad(Number(e.target.value))}
            style={inputStyle}
            onFocus={(e) => (e.target.style.border = "2px solid #ffb300")}
            onBlur={(e) => (e.target.style.border = "2px solid #e2b773")}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={labelStyle}>Subtotal:</label>
          <input
            type="number"
            value={subtotal}
            readOnly
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={labelStyle}>Nota:</label>
          <input
            type="text"
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            style={inputStyle}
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

export default ModalDetallePedido;
