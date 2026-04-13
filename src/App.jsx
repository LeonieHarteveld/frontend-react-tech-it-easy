import './App.css';
import {inventory, bestSellingTv} from "./constants/inventory.js";
import {amountSellingTv} from "./helpers/amountSoldTv.js";
import {originalStock} from "./helpers/originalStock.js";
import {currentStock} from "./helpers/currentStock.js";
import {infoTopSelling, priceTopSelling} from "./helpers/topSellingTv.js";

function App() {
    const totalSold = amountSellingTv(inventory);
    const totalStock = originalStock(inventory);
    const availableStock = currentStock(totalStock, totalSold);


    return (
        <div className="inner-container">
        <h1>Tech it easy dashboard</h1>
            <h2>Verkoopoverzicht</h2>
            <div className="dashboard-article">
            <article className="sold">
                <p>Aantal verkochte producten</p>
                <span>{totalSold}</span>
            </article><article className="original-stock">
                <p>Aantal ingekochte producten</p>
                <span>{totalStock}</span>
            </article><article className="current-stock">
                <p>Aantal te verkopen producten</p>
                <span>{availableStock}</span>
            </article>
            </div>
            <h2>Best verkochte tv</h2>
            <article>
                <h3>{infoTopSelling(bestSellingTv)}</h3>
                <p>{priceTopSelling(bestSellingTv)}</p>
            </article>
        </div>
)
}

export default App;
