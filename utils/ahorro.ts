export const obtenerPeriodoActual = () => {
  const hoy = new Date();
  const mes = hoy.toLocaleString("es-ES", { month: "long" });
  const anio = hoy.getFullYear();
  return `${mes} ${anio}`;
};

export const obtenerFechaLimiteActual = () => {
  const hoy = new Date();
  const fechaLimite = new Date(hoy.getFullYear(), hoy.getMonth(), 10);
  return fechaLimite.toISOString().split("T")[0];
};