// criar item
export const createitem = async (name, price, quantity) => {
    return {
        name,
        price,
        quantity,
        subtotal: (() => {
            return parseFloat((price * quantity).toFixed(2))
        })(),
    }
}

