const sliders = document.querySelectorAll(".slider");

sliders.forEach(slider => {
    const dots = slider.parentElement.querySelectorAll(".dot");

    slider.addEventListener("scroll", () => {
        const index = Math.round(slider.scrollLeft / slider.clientWidth);

        dots.forEach(dot => dot.classList.remove("active"));

        if (dots[index]) {
            dots[index].classList.add("active");
        }
    });
});









const menuBtn =
document.querySelector(
".menu-btn"
);

const sideMenu =
document.querySelector(
".side-menu"
);

const overlay =
document.querySelector(
".overlay"
);

/* Open/Close menu */
menuBtn.addEventListener(
"click",
()=>{

    sideMenu.classList
    .toggle("active");

    overlay.classList
    .toggle("active");

});

/* Click outside menu */
overlay.addEventListener(
"click",
()=>{

    sideMenu.classList
    .remove("active");

    overlay.classList
    .remove("active");

});





const images = document.querySelectorAll(".gallery-img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

images.forEach(image => {
    image.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = image.src;
    });
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});





const img = document.getElementById("lightbox-img");

let lastTap = 0;
let zoomed = false;

img.addEventListener("touchend", function(e) {
    const currentTime = Date.now();
    const tapLength = currentTime - lastTap;

    if (tapLength < 300 && tapLength > 0) {
        const touch = e.changedTouches[0];
        const rect = img.getBoundingClientRect();

        const x = ((touch.clientX - rect.left) / rect.width) * 100;
        const y = ((touch.clientY - rect.top) / rect.height) * 100;

        if (!zoomed) {
            img.style.transformOrigin = `${x}% ${y}%`;
            img.style.transform = "scale(2)";
            zoomed = true;
        } else {
            img.style.transformOrigin = "center";
            img.style.transform = "scale(1)";
            zoomed = false;
        }
    }

    lastTap = currentTime;
});





const features = document.querySelectorAll(".feature");

let current = 0;

function highlightFeature() {
    features.forEach(feature => {
        feature.classList.remove("active");
    });

    features[current].classList.add("active");

    current++;

    if (current >= features.length) {
        current = 0;
    }
}

highlightFeature();
setInterval(highlightFeature, 2000);
