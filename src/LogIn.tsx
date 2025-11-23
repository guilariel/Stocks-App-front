import axios from "axios";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserProvider";
import { useGetInfoUser } from "./GetUsersInfo";

function LogIn() {
    const context = useContext(UserContext);
    const [name, setName] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [token, setToken] = useState<string>("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();
    const user = useGetInfoUser(name);

    const HandleLogIn = async () => {
        setLoading(true);
        try {
            const response = await axios.post("https://localhost:5003/api/Users/login", {
                name,
                password
            });
            if (!response) throw new Error("incorrect credentials");

            setToken(response.data.token);

            if (!context || !user) return;

            localStorage.setItem("token", token);
            context.setUser(name);
            context.setFunds(user.funds);
            navigate("/home");
            alert("Sesión iniciada correctamente");
        }
        catch (err: any) {
            setError(err.message || "error while login in");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "420px" }}>
            <div className="card shadow-lg p-4">
                <h2 className="text-center mb-4">🔐 Iniciar Sesión</h2>

                <div className="mb-3">
                    <label className="form-label">Nombre</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Ingresa tu nombre"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Contraseña</label>
                    <input
                        type="password"
                        className="form-control"
                        placeholder="Ingresa tu contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    className="btn btn-primary w-100 mt-2"
                    onClick={HandleLogIn}
                    disabled={loading}
                >
                    {loading ? "Cargando..." : "Iniciar sesión"}
                </button>

                {error && (
                    <div className="alert alert-danger mt-3 text-center">
                        {error}
                    </div>
                )}
            </div>
        </div>
    );
}

export default LogIn;