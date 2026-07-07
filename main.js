 // =========================
// STICKY HEADER
// =========================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 50) {
        header.style.background = "#000";
        header.style.borderBottom = "1px solid #333";
    } else {
        header.style.background = "#000";
        header.style.borderBottom = "1px solid #222";
    }

});


// =========================
// ACTIVE SIZE BUTTONS
// =========================

document.querySelectorAll(".sizes").forEach(group => {

    const buttons = group.querySelectorAll("button");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            buttons.forEach(btn => btn.classList.remove("active-size"));

            button.classList.add("active-size");

        });

    });

});


// =========================
// SMOOTH SCROLL
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// =========================
// QUANTITY BUTTONS
// =========================

const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const count = document.getElementById("count");

if (plus && minus && count) {

    let quantity = 1;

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


// =========================
// LOADER
// =========================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});