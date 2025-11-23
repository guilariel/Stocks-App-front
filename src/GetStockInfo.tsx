import axios from "axios";
import { useState, useEffect } from "react";
import type { Price } from "./GetPriceInfo";
import { useNavigate } from "react-router-dom";

interface Stock {
  symbol: string;
  name: string;
  description: string;
  price: Price;
}

function GetAllStocks() {
  const [data, setData] = useState<Stock[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [limit, setLimit] = useState<number>(8);
  const [search, setSearch] = useState<string>("");
  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    try {
      const fetch = await axios.get(`https://localhost:5000/api/Stocks`);
      setData(fetch.data);
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const goPurchase = (stock: Stock) => {
    navigate("/purchase", {
      state: { stock },
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container mt-4">

      {/* SEARCH BAR */}
      <div className="mb-4">
        <label className="form-label fw-semibold">Buscar por nombre</label>
        <input
          type="text"
          className="form-control"
          placeholder="Ej: Apple, Tesla, Nvidia..."
          value={search}
          id="search"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && (
        <div className="d-flex justify-content-center my-4">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          Error: {error}
        </div>
      )}

      {/* GRID */}
      <div className="row g-3">
        {data
          ?.filter((stock) =>
            stock.name.toLowerCase().includes(search.toLowerCase())
          )
          .slice(0, limit)
          .map((stock) => (
            <div key={stock.symbol} className="col-12 col-sm-6 col-md-4 col-lg-3">

              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column">

                  <h5 className="card-title text-primary fw-bold">
                    {stock.name} <span className="text-secondary">({stock.symbol})</span>
                  </h5>

                  <p className="text-muted" style={{ fontSize: "0.9rem" }}>
                    {stock.description}
                  </p>

                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <span className="badge bg-success fs-6">
                      ${stock.price.price}
                    </span>

                    <button
                      onClick={() => goPurchase(stock)}
                      className="btn btn-outline-primary btn-sm"
                    >
                      Comprar
                    </button>
                  </div>

                </div>
              </div>

            </div>
          ))}
      </div>

      {/* SEE MORE */}
      {data && limit < data.length && (
        <div className="d-flex justify-content-center mt-4">
          <button
            className="btn btn-primary"
            onClick={() => setLimit(limit + 8)}
          >
            Ver más
          </button>
        </div>
      )}
    </div>
  );
}
function GetOneStock() {
  const [name, setName] = useState<string>("");
  const [data, setData] = useState<Stock | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://localhost:5000/api/Stocks/name/${name}`
      );
      setData(response.data);
    } catch (err: any) {
      setError(err.message || "Error al obtener los datos");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>

      <div className="card shadow p-4">
        <h4 className="text-center mb-3">Buscar Stock por Nombre</h4>

        <label className="form-label">Nombre</label>
        <input
          type="text"
          className="form-control"
          value={name}
          placeholder="Ej: Apple"
          onChange={(e) => setName(e.target.value)}
        />

        <button className="btn btn-primary w-100 mt-3" onClick={fetchData}>
          Buscar
        </button>

        <div className="mt-3">
          {loading && <p>Cargando...</p>}
          {error && <div className="alert alert-danger">{error}</div>}

          {data && (
            <div className="mt-3">
              <h5>{data.name} ({data.symbol})</h5>
              <p>{data.description}</p>
              <span className="badge bg-success fs-6">
                Precio: ${data.price.price}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export type { Stock };
export { GetAllStocks, GetOneStock };