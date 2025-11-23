import { useContext, useState } from "react";
import axios from "axios";
import type { possessionBack } from "./GetPossessions";
import { UserContext } from "./UserProvider";

function DeleteOnePossessionWithParameters({ inPossession }: { inPossession: possessionBack }) {
  const context = useContext(UserContext);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    if (!inPossession.owner.name || !inPossession.stock.name || inPossession.amount <= 0) {
      setError("Todos los campos deben estar completos y válidos.");
      setLoading(false);
      return;
    }

    try {
      await axios.delete(
        `https://localhost:5001/api/InPossession/${inPossession.owner.name}/${inPossession.stock.name}/${inPossession.amount}`
      );
      context?.setFunds(p => p + (inPossession.stock.price.price * inPossession.amount));
    } catch (err: any) {
      if (err.response) {
        setError(err.response.data || "Error del servidor");
      } else {
        setError(err.message || "Error al obtener los datos");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex flex-column my-2">

      {/* Botón rojo Bootstrap */}
      <button
        className="btn btn-danger btn-sm"
        onClick={fetchData}
        disabled={loading}
      >
        {loading ? (
          <>
            <span
              className="spinner-border spinner-border-sm me-2"
              role="status"
            ></span>
            Procesando...
          </>
        ) : (
          "Sell All"
        )}
      </button>

      {/* Texto de error */}
      {error && (
        <div className="alert alert-danger mt-2 py-2">
          {error}
        </div>
      )}
    </div>
  );
}

export { DeleteOnePossessionWithParameters };
