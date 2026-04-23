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

    function sortByPrice() {
        inventory.sort((a, b) => {
            return a.price - b.price;
        });

        console.log('Goedkoopste eerst', inventory);
    }

    function mostSold () {
        inventory.sort((a, b) => {
            return a.sold - b.sold;
        })
        console.log('Meest verkocht', inventory);
    }

    function suitableSport() {
        inventory.sort((a, b) => {
            return a.refreshRate - b.refreshRate;
        })
        console.log('Meest geschikt voor sport', inventory);
    }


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
            <>
                <h2>Alle tvs</h2>
                <button type="button" onClick={mostSold}>Meest verkocht eerst</button>
                <button type="button" onClick={sortByPrice}>Goedkoopste eerst</button>
                <button type="button" onClick={suitableSport}>Meest geschikt voor sport eerst</button>

                <ul>
                    {inventory.map((tv) => {
                        return (
                            <li key={tv.type}>
                                <h3>{infoTopSelling(tv)}</h3>
                                <p className="prizes">{priceTopSelling(tv)}</p>
                                <p className="sizes">{tvSizes(tv)}</p>

                                <ul className="feature-tv">
                                    {tv.options.map((feature) => (
                                        <li key={feature.name}>
                                            {feature.applicable ? (
                                                <img src={check} alt="" />
                                            ) : (
                                                <img src={minus} alt="" />
                                            )}
                                            {feature.name}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        );
                    })}
                </ul>
            </>

                    </div>
                    )
                    }

                        export default App;
