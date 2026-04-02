import { useState } from "react";

type Props = {
  emailLogin: string;
  password: string;
  setEmailLogin: (value: string) => void;
  setPassword: (value: string) => void;
  login: () => void;
};

export default function LoginForm({
  emailLogin,
  password,
  setEmailLogin,
  setPassword,
  login,
}: Props) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      style={{
        minHeight: "80vh",
        backgroundColor: "#f4f6f8",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
        paddingTop: 100,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          backgroundColor: "#ffffff",
          borderRadius: 16,
          padding: 24,
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          border: "1px solid #e5e7eb",
        }}
      >
        <h2
          style={{
            margin: 0,
            marginBottom: 8,
            fontSize: 28,
            color: "#111827",
          }}
        >
          Iniciar sesión
        </h2>

        <p
          style={{
            marginTop: 0,
            marginBottom: 24,
            color: "#2e343f",
            fontSize: 14,
          }}
        >
          Ingresa con tu correo y contraseña
        </p>

        <label
          style={{
            display: "block",
            marginBottom: 6,
            fontWeight: "bold",
            color: "#374151",
          }}
        >
          Correo
        </label>

        <input
          type="email"
          placeholder="Correo"
          value={emailLogin}
          onChange={(e) => setEmailLogin(e.target.value)}
          autoComplete="email"
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 10,
            border: "1px solid #d1d5db",
            marginBottom: 16,
            outline: "none",
            fontSize: 14,
            boxSizing: "border-box",
            backgroundColor: "#ffffff",
            color: "#111827",
          }}
        />

        <label
          style={{
            display: "block",
            marginBottom: 6,
            fontWeight: "bold",
            color: "#374151",
          }}
        >
          Contraseña
        </label>

        <div
          style={{
            position: "relative",
            marginBottom: 20,
          }}
        >
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            style={{
              width: "100%",
              padding: "12px 52px 12px 12px",
              borderRadius: 10,
              border: "1px solid #d1d5db",
              outline: "none",
              fontSize: 16,
              boxSizing: "border-box",
              backgroundColor: "#ffffff",
              color: "#111827",
              WebkitTextFillColor: "#111827",
            }}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: 12,
              top: "50%",
              transform: "translateY(-50%)",
              width: 32,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: 18,
            }}
          >
            {showPassword ? "✖" : "👁️"}
          </button>
        </div>

        <button
          onClick={login}
          style={{
            width: "100%",
            padding: "12px 16px",
            borderRadius: 10,
            border: "none",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: 15,
          }}
        >
          Ingresar
        </button>
      </div>
    </div>
  );
}