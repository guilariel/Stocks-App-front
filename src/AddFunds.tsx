import { useContext, useState } from 'react';
import { UserContext } from "./UserProvider";
import axios from 'axios';

function AddFunds() {
    const context = useContext(UserContext);
    const [amount, setAmount] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    if (!context || !context.user) {
        return <p className="text-danger text-center">Usuario no autenticado.</p>;
    }

    const fetchData = async () => {
        setLoading(true);
        try {
            await axios.post(`https://localhost:5003/api/Users/AddFunds/${context.user}/${amount}`);
        } catch (err: any) {
            setError(err.message || "Error al agregar fondos");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow p-3">
                <h4 className="text-center mb-3">Agregar Fondos</h4>

                <div className="mb-3">
                    <label className="form-label">Cantidad a agregar:</label>
                    <input
                        type="number"
                        className="form-control"
                        value={amount}
                        onChange={(e) => setAmount(parseFloat(e.target.value))}
                    />
                </div>

                <button className="btn btn-success w-100" onClick={fetchData}>
                    Agregar Fondos
                </button>

                {loading && <p className="text-primary mt-2 text-center">Cargando...</p>}
                {error && <p className="text-danger mt-2 text-center">{error}</p>}
            </div>
        </div>
    );
}

export default AddFunds;
