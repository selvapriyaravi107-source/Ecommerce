const products = [
    {name: "Headphones", price: 999, emoji: "🎧"},
    {name: "Smart Watch", price: 1499, emoji: "⌚"},
    {name: "Shoes", price: 1999, emoji: "👟"},
    {name: "Backpack", price: 799, emoji: "🎒"},
    {name: "Camera", price: 2999, emoji: "📷"},
    {name: "Sunglasses", price: 499, emoji: "🕶️"}
];

let cart = [];

function displayProducts() {
    document.getElementById("products").innerHTML =
        products.map((p, i) => `
        <div class="product">
            <h1>${p.emoji}</h1>
            <h3>${p.name}</h3>
            <p>Price: ₹${p.price}</p>
            <button onclick="addToCart(${i})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(index) {
    cart.push(products[index]);
    updateCart();
}

function updateCart() {
    document.getElementById("count").innerText = cart.length;

    document.getElementById("total").innerText =
        cart.reduce((sum, item) => sum + item.price, 0);

    document.getElementById("cartItems").innerHTML =
        cart.length === 0 ? "Your cart is empty" :
        cart.map(item => item.name + " - ₹" + item.price).join("<br>");
}

function checkout() {
    if (cart.length === 0) {
        alert("Please add products to cart!");
        return;
    }

    document.getElementById("summary").innerText =
        "You selected " + cart.length +
        " items. Total amount: ₹" +
        cart.reduce((sum, item) => sum + item.price, 0);

    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

displayProducts();