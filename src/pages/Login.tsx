import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { nativeGoogleSignIn } from "@/lib/google-auth";
import { useCloudAuth } from "@/hooks/use-cloud-auth";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useCloudAuth();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      const idToken = await nativeGoogleSignIn();

      await login(idToken);

      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Login Google gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <h1>LASTRONAUT POS</h1>

      <button
        onClick={handleLogin}
        disabled={loading}
        style={{
          padding: "14px 24px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        {loading ? "Masuk..." : "Masuk dengan Google"}
      </button>
    </div>
  );
}