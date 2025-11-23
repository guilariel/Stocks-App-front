import { useLocation } from "react-router-dom";
import { AddPossessionWithParameters } from "./AddPossession";
import BarraSuperior from "./BarraSuperior";

export function AddPossessionUI(){
    const location = useLocation();
    const {stock} = location.state || {}; 
    return(
        <>
            <div>
                <BarraSuperior/>
            </div>
            <div>
                <AddPossessionWithParameters stock={stock}/>
            </div>
            </>
    );
}