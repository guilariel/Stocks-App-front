import { GetAllStocks } from './GetStockInfo'
import BarraSuperior from './BarraSuperior'

function Home() {
    return (
        <div>
            <div>
                <BarraSuperior/>
                <GetAllStocks />
            </div>
        </div>);
}
export default Home;