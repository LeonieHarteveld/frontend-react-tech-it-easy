
export function amountSellingTv(inventory) {
    let countSold = 0
    for (let i = 0, len = inventory.length; i < len; i++) {
        countSold += inventory[i].sold
    }
    return countSold
}