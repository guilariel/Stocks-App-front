import axios from "axios";
import { useState } from "react";

interface EmpresaInfo {
  description: string;
  displaySymbol: string;
  symbol: string;
  type: string;
}

interface CompanyInfoResponse {
  count: number;
  result: EmpresaInfo[];
}

function ObtenerInfoEmpresa() {
  const [empresa, setEmpresa] = useState<string>('');
  const [moneda, setMoneda] = useState<string>('');
  const [data, setData] = useState<CompanyInfoResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    if (!empresa || !moneda) {
      setError("Por favor completá todos los campos.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`https://localhost:7106/api/Symbol/ObtenerStocks?name=${empresa}&currency=${moneda}`);
      setData(response.data);
    } catch (err: any) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div >
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-3 d-none d-md-block bg-light min-vh-100 p-3">
            <h5>Buscar información de la empresa:</h5>
            <ul className="nav flex-column">
              <li className="nav-item">
                <label htmlFor="empresa">Empresa:</label>
                <input
                  type="text"
                  id="empresa"
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value)}
                  className="form-control"
                />
              </li>
              <li>
                <label htmlFor="moneda">Moneda:</label>
                <input
                  type="text"
                  id="moneda"
                  value={moneda}
                  onChange={(e) => setMoneda(e.target.value.toUpperCase())}
                  className="form-control"
                />
              </li>
              <li className="nav-item mt-3">
                <button onClick={fetchData} className="btn btn-primary">
                  Buscar
                </button>
              </li>
            </ul>
          </div>
          <div className="col-md-9 col-lg-9 col-12 p-4">
            {loading && <p>Cargando...</p>}
            {error && <p className="text-danger">{error}</p>}
            {data && Array.isArray(data) && (
              <div>
                <h6>Resultados:</h6>
                <ul>
                  {data.map((item) => (
                    <li key={item.symbol}>
                      {item.displaySymbol} - {item.description}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {data && !Array.isArray(data) && (
              <p className="text-danger">La respuesta no es un array, revisa la estructura del backend.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ObtenerInfoEmpresa;

