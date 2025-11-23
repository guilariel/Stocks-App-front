import axios from "axios";
import { useState } from "react";

interface Price{
    price: number;
    date: Date;
}

function GetOnePrice(){
    const [name, setName] = useState<string>('');
    const [data, setData] = useState<Price | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const fetchData = async () =>{
        if(!name){
              setError("Symbol not found");
          return;
        }
        setLoading(true);
        try{
            const response = await axios.get(`https://localhost:5000/api/Stocks/price/${name}`);
            setData(response.data);
        }
        catch(err: any){
            setError(err.message || "Error al obtener los datos");
            setData(null);
        }
        finally{
            setLoading(false);
        }
    }
    
    return(
        <div>
            <label htmlFor="Name">Name:</label>
            <input 
                type="text" 
                id="symbol"
                value={name}
                onChange={(e) => (setName(e.target.value))}
            />
            <button onClick={fetchData}>search</button>
            <div>
                {loading && <p>Cargando...</p>}
                {error && <p className="text-danger">{error}</p>}
                {data?.price}
            </div>
        </div>
    );
    }

    export type { Price };  // Export the interface
    export default GetOnePrice;  // Export the component

