import { useEffect, useState } from "react";
import axios from "axios";

interface User{
    name: string;
    funds: number;
}
function GetOneUser(){
    const [name, setName] = useState<string>("");
    const [data, setData] = useState<User | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    
    const fetchData = async () => {
        setLoading(true);
        try{
            const response = await axios.get(`https://localhost:5000/api/Users/name/${name}`);
            setData(response.data);
        }
        catch(err: any){
            setError(err.message || "Error al obtener los datos");
        }
        finally{
            setLoading(false);
        }
    }
    return(
        <div>
            <div>
                <label htmlFor="name">Name:</label>
                <input 
                    type="text" 
                    id="name"
                    value={name}
                    onChange={(e) => (setName(e.target.value))}
                />
                <button onClick={fetchData}>Search</button>
            </div>
            <div>
                {loading && <p>loading...</p>}
                {error && <p>{error}</p>}
                {data?.name}
                {data?.funds}
            </div>
        </div>
    );
}

function GetAllUsers() {
    const [data, setData] = useState<User[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`https://localhost:7161/api/Users`);
            setData(response.data);
        }
        catch (err: any) {
            setError(err.message || "Error al obtener los datos");
        }
        finally {
            setLoading(false);
        }
    }
    return (
        <div>
            <div>
                <button onClick={fetchData}>Search</button>
            </div>
            <div>
                {loading && <p>loading...</p>}
                {error && <p>{error}</p>}
                {data?.map((user) => (
                    <li>
                        {user.name}
                        {user.funds}
                    </li>
                ))}
            </div>
        </div>
    );
}

function useGetInfoUser(name: string){
    const [data, setData] = useState<User | null>(null);
    
    const fetchData = async () => {    
        const response = await axios.get(`https://localhost:5000/api/Users/name/${name}`);
        setData(response.data);    
    }

    useEffect(() => {
        fetchData();
    }, [name]);

    return data;
}

export type {User};
export {GetOneUser, GetAllUsers, useGetInfoUser};