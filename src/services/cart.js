// add item ao carrinho
export const addItem = async (userCart, newItem) => {
    userCart.push(newItem)
}

// remover item
export const removeItem = async (userCart, index) => {
    const itemForRemove = userCart[index]

    // caso o item tenha mais de 1 item, apenas remover 1
    if(itemForRemove && itemForRemove.quantity > 1 ){
        userCart[index].quantity = itemForRemove.quantity-1
        console.log("\nRemoving item", userCart[index].name, "from your cart")
    }else if(itemForRemove && itemForRemove.quantity === 1){
        // caso o item tenha apenas 1 item, deletar o item da lista
       await deleteItem(userCart, itemForRemove.name)
    }

}

// deletar item
export const deleteItem = async (userCart, name) => {
    const index = userCart.findIndex((item) => item.name === name)
    
    console.log("\nDeleting item", userCart[index].name, "from your cart")
    
    if(index !== -1){
        // usando a funcao splice para remover por indice 
        userCart.splice(index, 1)
    }
}

// mostrar os itens que estão no carrinho e preco total
export const displayCart = async (userCart) => {
    console.log("\nShopee Cart List:")
    userCart.forEach((item, index) => { 
        console.log(`${index+1} - ${item.name} | ${item.quantity}un. | R$${item.subtotal}}`)
    });

   await calculateTotal(userCart)

}

// calcular total do carrinho
export const calculateTotal = async (userCart) => {
    const total = userCart.reduce((total, item) => item.subtotal + total, 0)
    console.log(`\nYour Shopee Cart Total is: R$${total.toFixed(2)}`)
    console.log("===================================================")
}