const itemName = 'Gaming Mouse';
let itemPrice = 25;
let itemQuantity = 3;
const taxRate = 0.07;

// Subtotal calculation
let subtotal = itemPrice * itemQuantity;
// Tax calculation
let tax = subtotal * taxRate;
// Total calculation
let total = subtotal + tax;

console.log(`Item: ${itemName}`);
console.log(`Price: $${itemPrice}`);
console.log(`Quantity: ${itemQuantity}`);
console.log(`Subtotal: $${subtotal.toFixed(2)}`);
console.log(`Tax: $${tax.toFixed(2)}`);
console.log(`Total: $${total.toFixed(2)}`);

console.log(`You are buying ${itemQuantity} ${itemName}(s). Your final total including tax is $${total.toFixed(2)}.`);
