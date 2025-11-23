import { useState , useContext} from "react";
import axios from "axios";
import type { possession } from "./GetPossessions";
import type { Stock } from "./GetStockInfo";
import { UserContext } from "./UserProvider";

function AddPossession() {
  const [inPossession, setPossession] = useState<possession>({
    userName: "",
    stockName: "",
    amount: 0,
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      await axios.post(
        `https://localhost:5002/api/InPossession/${inPossession.userName}/${inPossession.stockName}/${inPossession.amount}`
      );
    } catch (err: any) {
      setError(err.message || "Error al agregar la posesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <div className="card shadow p-4">

        <h3 className="text-center mb-4">➕ Agregar Posesión</h3>

        <div className="mb-3">
          <label className="form-label">Nombre del usuario</label>
          <input
            type="text"
            className="form-control"
            value={inPossession.userName}
            onChange={(e) =>
              setPossession((prev) => ({
                ...prev,
                userName: e.target.value,
              }))
            }
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Nombre del stock</label>
          <input
            type="text"
            className="form-control"
            value={inPossession.stockName}
            onChange={(e) =>
              setPossession((prev) => ({
                ...prev,
                stockName: e.target.value,
              }))
            }
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Cantidad</label>
          <input
            type="number"
            className="form-control"
            value={inPossession.amount}
            onChange={(e) =>
              setPossession((prev) => ({
                ...prev,
                amount: e.target.valueAsNumber,
              }))
            }
          />
        </div>

        <button
          className="btn btn-primary w-100"
          onClick={fetchData}
          disabled={loading}
        >
          {loading ? "Cargando..." : "Agregar"}
        </button>

        {error && <div className="alert alert-danger mt-3">{error}</div>}
      </div>
    </div>
  );
}

function AddPossessionWithParameters({ stock }: { stock: Stock }) {
  const context = useContext(UserContext);

  if (!context) {
    return (
      <div className="alert alert-warning container mt-5">
        ⚠️ Para comprar un stock, necesitás iniciar sesión.
      </div>
    );
  }

  const [inPossession, setPossession] = useState<possession>({
    userName: context.user,
    stockName: stock.name,
    amount: 0,
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      await axios.post(
        `https://localhost:5002/api/InPossession/${inPossession.userName}/${inPossession.stockName}/${inPossession.amount}`
      );

      // se descuenta el precio del fondo del usuario
      context.setFunds(
        (prev) => prev - inPossession.amount * stock.price.price
      );
    } catch (err: any) {
      setError(err.message || "Error al agregar la posesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <div className="card shadow p-4">

        <h3 className="text-center mb-3">
          Comprar: <span className="text-primary">{stock.name}</span>
        </h3>

        <p className="text-center text-muted">
          Precio unitario:{" "}
          <span className="badge bg-success">${stock.price.price}</span>
        </p>

        <div className="mb-3 mt-3">
          <label className="form-label">Cantidad a comprar</label>
          <input
            type="number"
            className="form-control"
            value={inPossession.amount}
            onChange={(e) =>
              setPossession((prev) => ({
                ...prev,
                amount: e.target.valueAsNumber,
              }))
            }
          />
        </div>

        <button
          className="btn btn-primary w-100"
          onClick={fetchData}
          disabled={loading}
        >
          {loading ? "Procesando compra..." : "Comprar"}
        </button>

        {error && <div className="alert alert-danger mt-3">{error}</div>}
      </div>
    </div>
  );
}




export {AddPossession, AddPossessionWithParameters};