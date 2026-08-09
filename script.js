// ==========================================
// SADHANA CRAFT LLP - MAIN JAVASCRIPT
// ==========================================

// Page load hone ke baad
document.addEventListener("DOMContentLoaded", function () {

    // Loader hide
    setTimeout(function () {
        const loader = document.getElementById("loader");

        if (loader) {
            loader.classList.add("hide");
        }
    }, 1800);


    // Scroll animation
    const animatedItems = document.querySelectorAll(".animate");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: 0.15
    });


    animatedItems.forEach(function (item) {
        observer.observe(item);
    });

});


// ==========================================
// BACK TO TOP
// ==========================================

function topFunction() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ==========================================
// PRODUCT POPUP
// ==========================================

function openPopup(image, title) {

    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popupImg");
    const popupTitle = document.getElementById("popupTitle");
    const whatsappBtn = document.getElementById("whatsappBtn");

    if (!popup) return;

    popupImg.src = image;
    popupTitle.textContent = title;

    // WhatsApp enquiry message
const message =
    "Hello Sadhana Craft LLP,%0A%0A" +
    "I am interested in: " + title +
    "%0A%0APlease share the price and details of this product.";
    whatsappBtn.href =
        "https://wa.me/919322488644?text=" + message;

    popup.classList.add("active");
}


// ==========================================
// CLOSE POPUP
// ==========================================

function closePopup() {

    const popup = document.getElementById("popup");

    if (popup) {
        popup.classList.remove("active");
    }

}


// ==========================================
// CLOSE POPUP WHEN CLICKING OUTSIDE
// ==========================================

window.addEventListener("click", function (event) {

    const popup = document.getElementById("popup");

    if (event.target === popup) {
        closePopup();
    }

});


// ==========================================
// ESC KEY - CLOSE POPUP
// ==========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closePopup();
    }

});