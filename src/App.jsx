import './App.css';
import {inventory, bestSellingTv} from "./constants/inventory.js";
import {amountSellingTv} from "./helpers/amountSoldTv.js";
import {originalStock} from "./helpers/originalStock.js";
import {currentStock} from "./helpers/currentStock.js";
import {infoTopSelling, priceTopSelling, tvSizes} from "./helpers/topSellingTv.js";
import {buttonClicked} from "./helpers/buttonClicked.js"
import check from "./assets/check.png";
import minus from "./assets/minus.png";
import showOutcomeInConsole from './constants/oefenbestand.js';

// import {getImage} from "./helpers/getImage.js";

function App() {
    const totalSold = amountSellingTv(inventory);
    const totalStock = originalStock(inventory);
    const availableStock = currentStock(totalStock, totalSold);
    showOutcomeInConsole();

    return (
        <div className="inner-container">

            <h1>Tech it easy dashboard</h1>
            <h2>Verkoopoverzicht</h2>
            <div className="dashboard-article">
                <article className="sold">
                    <p>Aantal verkochte producten</p>
                    <span>{totalSold}</span>
                </article>
                <article className="original-stock">
                    <p>Aantal ingekochte producten</p>
                    <span>{totalStock}</span>
                </article>
                <article className="current-stock">
                    <p>Aantal te verkopen producten</p>
                    <span>{availableStock}</span>
                </article>
            </div>

            <h2>Best verkochte tv</h2>
            <div className="top-selling">
                {/*<div>{getImage(bestSellingTv)}</div>*/}
                <div className="top-selling-img"><img src="https://image.coolblue.nl/max/500x500/products/1786196"
                                                      alt="Samsung tv"/></div>
                <article>
                    <h3>{infoTopSelling(bestSellingTv)}</h3>
                    <p className="prizes">{priceTopSelling(bestSellingTv)}</p>
                    <p className="sizes">{tvSizes(bestSellingTv)}</p>
                    <article className="tv-features">
                        <div className="feature-tv">
                            <img src={check} alt="check icon"/>
                            <p>wifi</p>
                        </div>
                        <div className="feature-tv">
                            <img src={minus} alt="minus icon"/>
                            <p>speech</p>
                        </div>
                        <div className="feature-tv">
                            <img src={check} alt="check icon"/>
                            <p>hdr</p>
                        </div>
                        <div className="feature-tv">
                            <img src={check} alt="check icon"/>
                            <p>bluetooth</p>
                        </div>
                        <div className="feature-tv">
                            <img src={minus} alt="minus icon"/>
                            <p>ambiLight</p>
                        </div>

                    </article>
                </article>

            </div>
            <button type="button" onClick={buttonClicked}>Meest verkocht eerst</button>
            <button type="button" onClick={buttonClicked}>Goedkoopste eerst</button>
            <button type="button" onClick={buttonClicked}>Meest geschikt voor sport eerst</button>


        </div>
    )
}

export default App;
