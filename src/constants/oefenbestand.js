// oefenbestand.js
import { inventory } from './inventory.js';

function showOutcomeInConsole() {
    const allTvTypes = inventory.map((item) => {
        return item.name
    })
    console.log(`Opdracht 1a ${allTvTypes.join(', ')}`);

    const soldOutTvs = inventory.filter((tv) => {
        return tv.originalStock === tv.sold
    })
    console.log(soldOutTvs);

    const infoNH3216SMART = inventory.find((tv) => {
        return tv.type === 'NH3216SMART'
    })

    console.log(infoNH3216SMART);

    const suitableSportTv = inventory.map((tv) => {
        if (tv.refreshRate >= 100) {
            return `name:${tv.brand} ${tv.name}, suitable: true`;
        } else {
            return `name: ${tv.brand} ${tv.name}, suitable: false`;
        }
    })
    console.log(`opdracht 1d ${suitableSportTv}`);

    const bigScreens = inventory.filter((tv) => {
        return tv.availableSizes.some((size) => size >= 65)
    })
    console.log(bigScreens);

    const ambiLight = inventory.filter((tv) => {
        return tv.options.some(option => option.name === 'ambiLight' && option.applicable === true);
    })

    console.log(ambiLight);
}

export default showOutcomeInConsole;