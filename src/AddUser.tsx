import { useState } from "react";
import axios from "axios";

function AddUser() {
    const [password, setPassword] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            await axios.post("https://localhost:5003/api/Users/add", {
                name,
                password
            });
        } catch (err: any) {
            setError(err.message || "Error al agregar el usuario");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "450px" }}>
            <div className="card p-4 shadow">
                <h3 className="text-center mb-4">➕ Agregar Usuario</h3>

                <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                        Nombre
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        value={name}
                        placeholder="Nombre del usuario"
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                        Contraseña
                    </label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        value={password}
                        placeholder="Contraseña"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    className="btn btn-success w-100"
                    onClick={fetchData}
                    disabled={loading}
                >
                    {loading ? "Cargando..." : "Agregar"}
                </button>

                {error && (
                    <div className="alert alert-danger text-center mt-3">
                        {error}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AddUser;
