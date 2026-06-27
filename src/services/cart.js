// Quais ações meu carrinho pode realizar?

// CASOS DE USO: adicionar item, remover item, calcular total, listar itens

// Adicionar item
function addItem(userCart, item) {
  userCart.push(item);
}

// deletar item do carrinho
function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);
  if (index === -1) {
    console.log("item not found");
    return false;
  }

  userCart.splice(index, 1);
  console.log(`Item ${name} removed from the cart.`);
  return true;
}

function removeItem(userCart, item) {
  const indexFound = userCart.findIndex((p) => p.name === item.name);
  if (indexFound === -1) {
    console.log("item not found");
    return false;
  }

  // item > 1 subtrair um item, item = 1 deletar o item
  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    const newSubtotal = userCart[indexFound].price * userCart[indexFound].quantity;
    userCart[indexFound].subtotal = () => newSubtotal;
    console.log(`Item ${item.name} quantity decreased by 1. New quantity: ${userCart[indexFound].quantity}`);
    return true;
  }

  userCart.splice(indexFound, 1);
  console.log(`Item ${item.name} removed from the cart.`);
  return true;
}

function displayCart(userCart) {
  console.log("Shopee cart list: ");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - Price: $${item.price} - Quantity: ${item.quantity} - Subtotal: $${item.subtotal()}`,
    );
  });
}

// calcular o total
function calculateTotal(userCart) {
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(`\nShopee Cart TOTAL IS 💵: $${result.toFixed(2)}`);
}

export { addItem, deleteItem, removeItem, calculateTotal, displayCart };
