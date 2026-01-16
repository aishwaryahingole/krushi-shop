let cart = [];
let total = 0;

function addToCart(product, price) {
  cart.push({ product, price });
  total += price;
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");

  cartList.innerHTML = "";

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.product} - ₹${item.price}`;
    cartList.appendChild(li);
  });

  totalDisplay.textContent = `Total: ₹${total}`;
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty! कृपया आधी प्रॉडक्ट जोडा.");
    return;
  }

  alert(
    "Thank you for shopping with Aajit Krushi Seva Kendra 🌾!\nतुमची खरेदी नोंदवली गेली आहे."
  );

  cart = [];
  total = 0;
  updateCart();
}
