import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { UserContext } from "./UserProvider";
import type { User } from "./GetUsersInfo";
import type { Stock } from "./GetStockInfo";
import { DeleteOnePossessionWithParameters } from "./DeletePossession";

interface possession {
  userName: string;
  stockName: string;
  amount: number;
}

interface possessionBack {
  owner: User;
  stock: Stock;
  amount: number;
}

function GetPossessionsByUser() {
  const name = useContext(UserContext);
  const [data, setData] = useState<possessionBack[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://localhost:5000/api/InPossession/ownerName/${name?.user}`
      );
      setData(response.data || []);
    } catch (err: any) {
      setError(err.message || "Error al obtener los datos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container mt-4">

      {/* Loading */}
      {loading && (
        <div className="d-flex justify-content-center my-3">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {/* Lista de posesiones */}
      <ul className="list-group">
        {data.map((item, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <strong>{item.stock?.name ?? "Sin stock"}</strong>  
              <br />
              <span className="text-muted">
                Owner: {item.owner?.name ?? "Sin usuario"}
              </span>
              <br />
              <span>Cantidad: {item.amount}</span>
            </div>

            {/* Botón sell all */}
            <div>
              <DeleteOnePossessionWithParameters inPossession={item} />
            </div>
          </li>
        ))}
      </ul>

      {/* Si no tiene acciones */}
      {!loading && data.length === 0 && (
        <p className="text-muted mt-3">No tenés acciones en posesión.</p>
      )}
    </div>
  );
}

export type { possession, possessionBack };
export default GetPossessionsByUser;
