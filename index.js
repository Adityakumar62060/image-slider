const slider = document.getElementById("slider");
const slides = slider.querySelector(".slides");
const images = slides.querySelectorAll("img");
const prevBtn = slider.querySelector(".prev");
const nextBtn = slider.querySelector(".next");
const dotsContainer = slider.querySelector(".dots");

let index = 0;
let totalSlides = images.length;

/* Create dots dynamically */
images.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");

    dot.addEventListener("click", () => showSlide(i));
    dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll(".dot");

function showSlide(i) {
    index = (i + totalSlides) % totalSlides;
    slides.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
}

nextBtn.addEventListener("click", () => showSlide(index + 1));
prevBtn.addEventListener("click", () => showSlide(index - 1));

setInterval(() => showSlide(index + 1), 3000);
