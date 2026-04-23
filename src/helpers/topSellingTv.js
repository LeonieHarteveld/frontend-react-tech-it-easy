export function infoTopSelling (lijst) {
    const brand = lijst.brand;
    const name = lijst.name;
    const type = lijst.type;
    return `${brand} ${type} - ${name}`;
}

export function priceTopSelling (lijst) {
    const price = lijst.price;
    return `€${price},-`;
}

export function tvSizes(lijst) {
    let sizes = [];

    for (let i = 0; i < lijst.availableSizes.length; i++) {
        sizes.push(`${lijst.availableSizes[i]} inch (${Math.round(lijst.availableSizes[i] * 2.54)} cm)`);
    }

    return sizes.join(' | ');
}

