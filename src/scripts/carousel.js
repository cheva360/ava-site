let index = 1;
updateSlide(index)

// Next/previous controls
function plusSlides(n) {
    updateSlide(index += n);
}

// Thumbnail image controls
function currentSlide(n) {
    updateSlide(index = n);
}

function updateSlide(n) {
    let i;
    let items = document.getElementsByClassName("carouselItem");
    let dots = document.getElementsByClassName("dot");

    if (n > items.length) { index = 1 }
    if (n < 1) { index = items.length }

    for (i = 0; i < items.length; i++) {
        items[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    items[index - 1].style.display = "block";
    dots[index - 1].className += " active";
}

document.querySelector(".prev").addEventListener("click", () => {
    plusSlides(-1);
}, false);
document.querySelector(".next").addEventListener("click", () => {
    plusSlides(1);
}, false);

// dot clicking. genius mode.. activate.
const dots = document.querySelectorAll(".dot")
dots.forEach(dot => {
    let parent = dot.parentNode;
    var index = Array.prototype.indexOf.call(parent.children, dot);
    dot.addEventListener("click", () => {
        currentSlide(index + 1);
    }, false);
});
