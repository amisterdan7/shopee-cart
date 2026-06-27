// CASOS DE USO DOS ITENS

// criar item com subtotal calculado

function createItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subtotal: () => price * quantity,
    };
}


export default createItem