// Create shopping cart
let cart = [];

// Add products
function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    updateCart();

    alert(name + " successfully added to cart!");
}

// Update shopping cart
function updateCart() {

    // Update navigation counter
    document.getElementById("nav-cart-count").textContent = cart.length;

    // Update cart counter
    document.getElementById("cart-count").textContent = cart.length;

    // Calculate total price
    let total = 0;

    cart.forEach(function(product) {
        total += product.price;
    });

    // Display total
    document.getElementById("cart-total").textContent =
        "GH₵ " + total.toFixed(2);
}
alert("JavaScript is working!");
console.log("JavaScript is connected!");

function searchProducts() {

    let input = document.getElementById("searchInput")
        .value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(function(product) {

        let name = product.querySelector("h3")
            .textContent.toLowerCase();

        if (name.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

}

// Search automatically while typing
document.getElementById("searchInput")
.addEventListener("input", searchProducts);


  const whatsappForm = document.getElementById("whatsapp-order-form");
  const storeWhatsAppNumber = "233XXXXXXXXX"; // Replace with your 233XXXXXXXXX number

  if (whatsappForm) {
    whatsappForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("customer-name").value.trim();
      const phone = document.getElementById("customer-phone").value.trim();
      const items = document.getElementById("item-interest").value.trim();
      const details = document.getElementById("message").value.trim();

      const lines = [
        "Hello Accessory Store, I would like to place an order:",
        `Name: ${name}`,
        `Phone/WhatsApp: ${phone}`
      ];

      if (items) {
        lines.push(`Items: ${items}`);
      }
      if (details) {
        lines.push(`Delivery/Notes: ${details}`);
      }

      const encodedText = encodeURIComponent(lines.join("\n"));
      const whatsappUrl = `https://wa.me/${storeWhatsAppNumber}?text=${encodedText}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
