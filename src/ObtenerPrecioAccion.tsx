import { useState } from 'react';
import axios from 'axios';

interface Quote {
  c: number;
  h: number;
  l: number;
  o: number;
  pc: number;
  t: number;
}

function ObtenerPrecioAccion() {
  const [symbol, setSymbol] = useState('');
  const [data, setData] = useState<Quote | null>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;
  return (
    <div className="container mt-5">
      <h5>Buscar precio de accion:</h5>
      <div className="mb-1">
        <label htmlFor="simbolo">símbolo:</label>
        <input type="text" value={symbol} id="simbolo" onChange={(e) => { setSymbol(e.target.value.toUpperCase()) }} />
      </div>
      <button className="btn btn-primary" >Buscar</button>
      {data && (
        <div>
          <p>Precio actual: {data.c}</p>
          <p>Máximo: {data.h}</p>
          <p>Low price of the day: {data.l}</p>
          <p>Open price of the day: {data.o}</p>
          <p>Precio de cierre anterior: {data.pc}</p>
          <p>t: {data.t}</p>
        </div>
      )}
    </div>
  );
}

function ObtenerPrecio(action: string, currency: string) {
  return (
    <div>

    </div>
  );
}

export default ObtenerPrecioAccion;