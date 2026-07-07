 // ===========================
// PRODUCT PAGE
// ===========================

// Main Image
const mainImage = document.getElementById("main-image");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach((thumb) => {

    thumb.addEventListener("click", () => {

        if (mainImage) {
            mainImage.src = thumb.src;
        }

    });

});

// Size Selection
const sizeButtons = document.querySelectorAll(".sizes button");

sizeButtons.forEach((button) => {

    button.addEventListener("click", () => {

        sizeButtons.forEach(btn => {
            btn.classList.remove("active-size");
        });

        button.classList.add("active-size");

    });

});

// Quantity
let quantity = 1;

const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const count = document.getElementById("count");

if (plus && minus && count) {

    plus.addEventListener("click", () => {

        quantity++;
        count.textContent = quantity;

    });

    minus.addEventListener("click", () => {

        if (quantity > 1) {

            quantity--;
            count.textContent = quantity;

        }

    });

}

// Buy Now
const buyBtn = document.querySelector(".buy");

if (buyBtn) {

    buyBtn.addEventListener("click", () => {

        window.location.href = "checkout.html";

    });

}