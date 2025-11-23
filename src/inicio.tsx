import ObtenerInfoEmpresa from "./ObtenerInfoEmpresa";
import ObtenerPrecioAccion from "./ObtenerPrecioAccion";
const Inicio = () => {
    return (
        <div>
            <h1>Página de Inicio</h1>
            <p>Bienvenido a la página de inicio. Aquí puedes encontrar información relevante y enlaces a otras secciones del sitio.</p>
               <ObtenerInfoEmpresa />
               <ObtenerPrecioAccion />
        </div>
    );
};

export default Inicio;
 