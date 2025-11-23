import BarraSuperior from "./BarraSuperior";
import GetPossessionsByUser from "./GetPossessions";

export function GetPossessionsUI(){
    return(
        <div>
            <div>
                <BarraSuperior/>
            </div>
            <div>
                <GetPossessionsByUser/>
            </div>
        </div>
    );
}