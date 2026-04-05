// HEADER SLIDER
const imgs = document.querySelectorAll('.header-slider ul img');
const prev_btn = document.querySelector('.control_prev');
const next_btn = document.querySelector('.control_next');

let n = 0;

function changeSlide() {
    imgs.forEach(img => img.style.display = 'none'); // hide all
    imgs[n].style.display = 'block'; // show current
}
changeSlide();

// Prev button
prev_btn.addEventListener('click', () => {
    n = (n > 0) ? n - 1 : imgs.length - 1;
    changeSlide();
});

// Next button
next_btn.addEventListener('click', () => {
    n = (n < imgs.length - 1) ? n + 1 : 0;
    changeSlide();
});

// Auto Slide every 5 seconds
setInterval(() => {
    n = (n < imgs.length - 1) ? n + 1 : 0;
    changeSlide();
}, 5000);


// PRODUCT SLIDER (scroll horizontally with mouse wheel)
const scrollContainer = document.querySelectorAll('.products');

scrollContainer.forEach(item => {
    item.addEventListener('wheel', (evt) => {
        evt.preventDefault();
        item.scrollLeft += evt.deltaY; // ✅ fixed: use deltaY for vertical scroll
    });
});
