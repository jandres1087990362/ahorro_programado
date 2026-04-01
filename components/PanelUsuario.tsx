import UsuarioCard from "./UsuarioCard";

type Usuario = {
  id: number;
  nombre: string;
  email: string;
  saldo_total: number;
  rol: string;
};

type Pago = {
  id: number;
  usuario_id: number;
  valor: number;
  fecha_pago: string;
  observacion: string;
};

type Cuota = {
  id: number;
  usuario_id: number;
  valor_cuota: number;
  fecha_limite: string;
  estado: string;
  periodo: string;
};

type Props = {
  usuarioActual: Usuario;
  pagos: Pago[];
  cuotas: Cuota[];
  logout: () => void;
};

export default function PanelUsuario({
  usuarioActual,
  pagos,
  cuotas,
  logout,
}: Props) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        padding: 20,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <h1 style={{ margin: 0, color: "#111827" }}>Mi ahorro</h1>
            <p style={{ margin: "8px 0 0 0", color: "#6b7280" }}>
              Sesión: <b>{usuarioActual.nombre}</b> ({usuarioActual.rol})
            </p>
          </div>

          <button
            onClick={logout}
            style={{
              padding: "10px 16px",
              borderRadius: 10,
              border: "none",
              backgroundColor: "#ef4444",
              color: "#ffffff",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Cerrar sesión
          </button>
        </div>

        <UsuarioCard usuario={usuarioActual} pagos={pagos} cuotas={cuotas} />
      </div>
    </div>
  );
}