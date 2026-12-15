
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { handleLoginCallback } from "../auth/auth";

function CallbackPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    handleLoginCallback()
      .then(() => {
        navigate("/", { replace: true });
      })
      .catch((err) => {
        console.error("Login callback failed:", err);
        setError("Authentication failed. Please try again.");
      });
  }, [navigate]);

  if (error) {
    return <p>{error}</p>;
  }

  return <p>Completing authentication...</p>;
}

export default CallbackPage;
