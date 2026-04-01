"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import LoginForm from "../components/LoginForm";
import PanelAdmin from "../components/PanelAdmin";
import PanelUsuario from "../components/PanelUsuario";
import {
  obtenerPeriodoActual,
  obtenerFechaLimiteActual,
} from "../utils/ahorro";

type Usuario = {
  id: number;
  nombre: string;
  email: string;
  saldo_total: number;
  rol: string;
  auth_id: string;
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

export default function Home() {
  const [session, setSession] = useState<any>(null);
  const [emailLogin, setEmailLogin] = useState("");
  const [password, setPassword] = useState("");

  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [cuotas, setCuotas] = useState<Cuota[]>([]);
  const [usuarioActual, setUsuarioActual] = useState<Usuario | null>(null);

  const [valor, setValor] = useState("");
  const [usuarioId, setUsuarioId] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const cargarTodo = async () => {
    const { data: usuariosData, error: usuariosError } = await supabase
      .from("usuarios")
      .select("*")
      .order("id", { ascending: true });

    const { data: pagosData, error: pagosError } = await supabase
      .from("pagos")
      .select("*")
      .order("id", { ascending: false });

    const { data: cuotasData, error: cuotasError } = await supabase
      .from("cuotas")
      .select("*")
      .order("id", { ascending: false });

    if (usuariosError) console.log("ERROR USUARIOS:", usuariosError);
    if (pagosError) console.log("ERROR PAGOS:", pagosError);
    if (cuotasError) console.log("ERROR CUOTAS:", cuotasError);

    setUsuarios(usuariosData || []);
    setPagos(pagosData || []);
    setCuotas(cuotasData || []);
  };

  const cargarUsuarioActual = async (authId: string) => {
    const { data, error } = await supabase
      .from("usuarios")
      .select("*")
      .eq("auth_id", authId)
      .single();

    if (error) {
      console.log("ERROR USUARIO ACTUAL:", error);
      return;
    }

    setUsuarioActual(data);
  };

  useEffect(() => {
    if (session) {
      cargarTodo();
      cargarUsuarioActual(session.user.id);
    } else {
      setUsuarioActual(null);
    }
  }, [session]);

  const login = async () => {
  const { error } = await supabase.auth.signInWithPassword({
    email: emailLogin,
    password,
  });

  if (error) {
    console.log(error);
    alert("Error al iniciar sesión");
    return;
  }

  setPassword("");
};
  const logout = async () => {
  await supabase.auth.signOut();
  setUsuarioActual(null);
  setPassword("");
};

  const crearCuotaDelMes = async () => {
    if (usuarios.length === 0) {
      alert("No hay usuarios registrados.");
      return;
    }

    const periodoActual = obtenerPeriodoActual();
    const fechaLimite = obtenerFechaLimiteActual();
    let creadas = 0;
    let repetidas = 0;

    for (const usuario of usuarios) {
      const { data: existente, error: errorBusqueda } = await supabase
        .from("cuotas")
        .select("*")
        .eq("usuario_id", usuario.id)
        .eq("periodo", periodoActual)
        .maybeSingle();

      if (errorBusqueda) {
        console.log("ERROR AL BUSCAR CUOTA:", errorBusqueda);
        alert(`Error al validar cuota para ${usuario.nombre}`);
        return;
      }

      if (existente) {
        repetidas++;
        continue;
      }

      const { error } = await supabase.from("cuotas").insert([
        {
          usuario_id: usuario.id,
          valor_cuota: 50000,
          fecha_limite: fechaLimite,
          estado: "pendiente",
          periodo: periodoActual,
        },
      ]);

      if (error) {
        console.log("ERROR AL CREAR CUOTA:", error);
        alert(`Error al crear cuota para ${usuario.nombre}`);
        return;
      }

      creadas++;
    }

    if (creadas > 0 && repetidas > 0) {
      alert(
        `Proceso terminado. Se crearon ${creadas} cuota(s) y ${repetidas} ya existían.`
      );
    } else if (creadas > 0) {
      alert(`Se crearon ${creadas} cuota(s) correctamente.`);
    } else {
      alert("Ya existe la cuota de este mes para todos los usuarios.");
    }

    cargarTodo();
  };

  const registrarPago = async () => {
    if (!usuarioId || !valor) {
      alert("Completa los datos");
      return;
    }

    const usuario = usuarios.find((u) => u.id === Number(usuarioId));
    const valorNum = Number(valor);

    if (!usuario || valorNum <= 0) {
      alert("Datos inválidos");
      return;
    }

    const hoy = new Date().toISOString().split("T")[0];

    const { error: errorPago } = await supabase.from("pagos").insert([
      {
        usuario_id: Number(usuarioId),
        valor: valorNum,
        fecha_pago: hoy,
        observacion: "pago registrado por admin",
      },
    ]);

    if (errorPago) {
      console.log("ERROR AL GUARDAR PAGO:", errorPago);
      alert("Error al guardar el pago");
      return;
    }

    const { error: errorSaldo } = await supabase
      .from("usuarios")
      .update({
        saldo_total: Number(usuario.saldo_total) + valorNum,
      })
      .eq("id", usuario.id);

    if (errorSaldo) {
      console.log("ERROR AL ACTUALIZAR SALDO:", errorSaldo);
      alert("El pago se guardó, pero no se actualizó el saldo");
      return;
    }

    const periodoActual = obtenerPeriodoActual();

    const cuotaUsuario = cuotas.find(
      (c) => c.usuario_id === Number(usuarioId) && c.periodo === periodoActual
    );

    if (cuotaUsuario) {
      const { data: pagosPeriodo, error: errorPagosPeriodo } = await supabase
        .from("pagos")
        .select("*")
        .eq("usuario_id", Number(usuarioId));

      if (errorPagosPeriodo) {
        console.log("ERROR AL LEER PAGOS DEL PERIODO:", errorPagosPeriodo);
        alert("El pago se guardó, pero no se pudo revisar la cuota");
        cargarTodo();
        return;
      }

      const [anioCuota, mesCuota] = cuotaUsuario.fecha_limite.split("-");

      const totalPagado = (pagosPeriodo || [])
        .filter((p) => {
          if (!p.fecha_pago) return false;
          const [anioPago, mesPago] = p.fecha_pago.split("-");
          return anioPago === anioCuota && mesPago === mesCuota;
        })
        .reduce((acc, p) => acc + Number(p.valor), 0);

      const nuevoEstado =
        totalPagado >= Number(cuotaUsuario.valor_cuota)
          ? "pagada"
          : "pendiente";

      const { error: errorCuota } = await supabase
        .from("cuotas")
        .update({ estado: nuevoEstado })
        .eq("id", cuotaUsuario.id);

      if (errorCuota) {
        console.log("ERROR AL ACTUALIZAR CUOTA:", errorCuota);
        alert("El pago se guardó, pero no se actualizó la cuota");
        cargarTodo();
        return;
      }
    }

    alert("Pago registrado correctamente");
    setValor("");
    setUsuarioId("");
    cargarTodo();
  };

  if (!session) {
    return (
      <LoginForm
        emailLogin={emailLogin}
        password={password}
        setEmailLogin={setEmailLogin}
        setPassword={setPassword}
        login={login}
      />
    );
  }

  if (!usuarioActual) {
    return <div style={{ padding: 40 }}>Cargando usuario...</div>;
  }

  const esAdmin = usuarioActual.rol === "admin";

  if (esAdmin) {
    return (
      <PanelAdmin
        usuarioActual={usuarioActual}
        usuarios={usuarios}
        pagos={pagos}
        cuotas={cuotas}
        logout={logout}
        usuarioId={usuarioId}
        setUsuarioId={setUsuarioId}
        valor={valor}
        setValor={setValor}
        registrarPago={registrarPago}
        crearCuotaDelMes={crearCuotaDelMes}
      />
    );
  }

  return (
    <PanelUsuario
      usuarioActual={usuarioActual}
      pagos={pagos}
      cuotas={cuotas}
      logout={logout}
    />
  );
}