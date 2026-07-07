 function addToCart(name, price, image, size) {

    const product = {
        name: name,
        price: price,
        image: image,
        size: size,
        qty: 1
    };

    localStorage.setItem("cart", JSON.stringify(product));

    window.location.href = "cart.html";

}

const cart = JSON.parse(localStorage.getItem("cart"));

if (cart) {

    const cartName = document.getElementById("cart-name");
    const cartPrice = document.getElementById("cart-price");
    const cartImage = document.getElementById("cart-image");
    const cartSize = document.getElementById("cart-size");
    const cartQty = document.getElementById("cart-qty");

    if (cartName) cartName.textContent = cart.name;
    if (cartPrice) cartPrice.textContent = cart.price + " EGP";
    if (cartImage) cartImage.src = cart.image;
    if (cartSize) cartSize.textContent = "Size: " + cart.size;
    if (cartQty) cartQty.textContent = "Quantity: " + cart.qty;
}