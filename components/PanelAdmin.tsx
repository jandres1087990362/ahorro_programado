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
  usuarios: Usuario[];
  pagos: Pago[];
  cuotas: Cuota[];
  logout: () => void;
  usuarioId: string;
  setUsuarioId: (value: string) => void;
  valor: string;
  setValor: (value: string) => void;
  registrarPago: () => void;
  crearCuotaDelMes: () => void;
};

export default function PanelAdmin({
  usuarioActual,
  usuarios,
  pagos,
  cuotas,
  logout,
  usuarioId,
  setUsuarioId,
  valor,
  setValor,
  registrarPago,
  crearCuotaDelMes,
}: Props) {
  const totalGeneral = usuarios.reduce(
    (acc, u) => acc + Number(u.saldo_total),
    0
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        padding: 20,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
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
            <h1 style={{ margin: 0, color: "#111827" }}>Panel administrador</h1>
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

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
          }}
        >
          <h2 style={{ marginTop: 0, color: "#111827" }}>Resumen general</h2>
          <p
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: "bold",
              color: "#111827",
            }}
          >
            ${totalGeneral}
          </p>
          <p style={{ marginTop: 8, color: "#6b7280" }}>
            Total ahorrado entre todos los usuarios
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
          }}
        >
          <h2 style={{ marginTop: 0, color: "#111827" }}>Registrar pago</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <select
              value={usuarioId}
              onChange={(e) => setUsuarioId(e.target.value)}
              style={{
                padding: 12,
                borderRadius: 10,
                border: "1px solid #d1d5db",
                fontSize: 16,
                backgroundColor: "#ffffff",
                color: "#374151",
                WebkitTextFillColor: "#374151",
                appearance: "none",
                WebkitAppearance: "none",
              }}
            >
              <option value="" style={{ color: "#374151" }}>
               Seleccionar usuario
               </option>
              {usuarios.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.nombre}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Ej: 50000"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              style={{
                padding: 12,
                borderRadius: 10,
                border: "1px solid #d1d5db",
                fontSize: 16,
                backgroundColor: "#ffffff",
                color: "#374151",
                WebkitTextFillColor: "#374151",
                appearance: "none",
                WebkitAppearance: "none",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              onClick={registrarPago}
              style={{
                padding: "12px 18px",
                borderRadius: 10,
                border: "none",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Registrar pago
            </button>

            <button
              onClick={crearCuotaDelMes}
              style={{
                padding: "12px 18px",
                borderRadius: 10,
                border: "none",
                backgroundColor: "#059669",
                color: "#ffffff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Crear cuota del mes
            </button>
          </div>
        </div>

        {usuarios.map((u) => (
          <UsuarioCard
            key={u.id}
            usuario={u}
            pagos={pagos}
            cuotas={cuotas}
            compacto={true}
          />
        ))}
      </div>
    </div>
  );
}