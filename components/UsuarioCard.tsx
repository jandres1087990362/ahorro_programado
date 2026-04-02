"use client";

import { useState } from "react";
import { obtenerPeriodoActual } from "../utils/ahorro";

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
  usuario: Usuario;
  pagos: Pago[];
  cuotas: Cuota[];
  compacto?: boolean;
};

export default function UsuarioCard({
  usuario,
  pagos,
  cuotas,
  compacto = false,
}: Props) {
  const [mostrarDetalle, setMostrarDetalle] = useState(false);

  const pagosUsuario = pagos.filter((p) => p.usuario_id === usuario.id);
  const periodoActual = obtenerPeriodoActual();

  const cuota = cuotas.find(
    (c) => c.usuario_id === usuario.id && c.periodo === periodoActual
  );

  let totalPeriodo = 0;
  let estado = "sin cuota";

  if (cuota) {
    const [anio, mes] = cuota.fecha_limite.split("-");

    const pagosDelMes = pagosUsuario.filter((p) => {
      if (!p.fecha_pago) return false;

      const [anioPago, mesPago] = p.fecha_pago.split("-");
      return anioPago === anio && mesPago === mes;
    });

    totalPeriodo = pagosDelMes.reduce((acc, p) => acc + Number(p.valor), 0);

    estado =
      totalPeriodo >= Number(cuota.valor_cuota) ? "pagada" : "pendiente";
  }

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: 16,
        padding: 20,
        marginBottom: 18,
        boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          alignItems: "start",
        }}
      >
        <div style={{ minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>Nombre</p>
          <p
            style={{
              margin: "6px 0 0 0",
              fontWeight: "bold",
              color: "#111827",
              wordBreak: "break-word",
            }}
          >
            {usuario.nombre}
          </p>
        </div>

        <div style={{ minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>Correo</p>
          <p
            style={{
              margin: "6px 0 0 0",
              color: "#111827",
              wordBreak: "break-word",
              overflowWrap: "anywhere",
              lineHeight: 1.4,
            }}
          >
            {usuario.email}
          </p>
        </div>

        <div style={{ minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>
            Saldo total
          </p>
          <p
            style={{
              margin: "6px 0 0 0",
              fontWeight: "bold",
              color: "#111827",
              fontSize: 20,
              wordBreak: "break-word",
            }}
          >
            ${usuario.saldo_total}
          </p>
        </div>

        <div style={{ minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>Rol</p>
          <p
            style={{
              margin: "6px 0 0 0",
              fontWeight: "bold",
              textTransform: "capitalize",
              color: "#111827",
              wordBreak: "break-word",
            }}
          >
            {usuario.rol}
          </p>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <button
          onClick={() => setMostrarDetalle(!mostrarDetalle)}
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "none",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            fontWeight: "bold",
            cursor: "pointer",
            width: compacto ? "auto" : "auto",
            maxWidth: "100%",
          }}
        >
          {mostrarDetalle ? "Ocultar detalle" : "Ver detalle"}
        </button>
      </div>

      {mostrarDetalle && (
        <div
          style={{
            borderTop: "1px solid #e5e7eb",
            paddingTop: 16,
            marginTop: 16,
          }}
        >
          <h3 style={{ marginTop: 0, color: "#111827" }}>Cuota actual</h3>

          {cuota ? (
            <div
              style={{
                backgroundColor: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: 12,
                padding: 14,
                marginBottom: 16,
                color: "#111827",
              }}
            >
              <p style={{ margin: "6px 0", lineHeight: 1.5 }}>
                <b>Valor mínimo:</b> ${cuota.valor_cuota}
              </p>
              <p style={{ margin: "6px 0", lineHeight: 1.5 }}>
                <b>Fecha límite:</b> {cuota.fecha_limite}
              </p>
              <p style={{ margin: "6px 0", lineHeight: 1.5 }}>
                <b>Periodo:</b> {cuota.periodo}
              </p>
              <p style={{ margin: "6px 0", lineHeight: 1.5 }}>
                <b>Total pagado en el periodo:</b> ${totalPeriodo}
              </p>
              <p style={{ margin: "6px 0", lineHeight: 1.5 }}>
                <b>Estado:</b>{" "}
                <span
                  style={{
                    display: "inline-block",
                    padding: "4px 10px",
                    borderRadius: 999,
                    backgroundColor:
                      estado === "pagada" ? "#dcfce7" : "#fef3c7",
                    color: estado === "pagada" ? "#166534" : "#92400e",
                    fontWeight: "bold",
                  }}
                >
                  {estado}
                </span>
              </p>
            </div>
          ) : (
            <p style={{ color: "#6b7280" }}>No tiene cuota</p>
          )}

          <h3 style={{ color: "#111827" }}>Historial de pagos</h3>

          {pagosUsuario.length === 0 ? (
            <p style={{ color: "#6b7280" }}>No tiene pagos</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {pagosUsuario.map((p) => (
                <div
                  key={p.id}
                  style={{
                    backgroundColor: "#f9fafb",
                    border: "1px solid #e5e7eb",
                    borderRadius: 10,
                    padding: "10px 12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ fontWeight: "bold", color: "#111827" }}>
                    ${p.valor}
                  </span>
                  <span style={{ color: "#6b7280" }}>{p.fecha_pago}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}