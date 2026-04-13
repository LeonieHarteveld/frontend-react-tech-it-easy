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