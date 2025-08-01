import { faker } from "@faker-js/faker";
import { createitem } from "./services/item.js";
import { addItem, calculateTotal, deleteItem, displayCart, removeItem } from "./services/cart.js";

const cart = []
console.log("Welcome to your Shopee Cart!")
const itemsQuantity = 5;

for (let i = 0; i <= itemsQuantity; i++){
    const newItem = await createitem(faker.vehicle.vehicle(), faker.number.float({ min: 1, max: 30 }), faker.number.int({ min: 1, max: 5 }))
    addItem(cart, newItem)
}

await displayCart(cart)

await removeItem(cart, faker.number.int({ min: 0, max: cart.length }))

await deleteItem(cart, cart[faker.number.int({ min: 0, max: cart.length })].name)

await displayCart(cart)
