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
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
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
            color: "#6b7280",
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
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 10,
            border: "1px solid #d1d5db",
            marginBottom: 20,
            outline: "none",
            fontSize: 14,
            boxSizing: "border-box",
          }}
        />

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