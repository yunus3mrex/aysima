const slider = document.getElementById("slider");
const overlay = document.getElementById("overlay");
const container = document.querySelector(".container");

let isDragging = false;

slider.addEventListener("mousedown", () => {
    isDragging = true;
});

window.addEventListener("mouseup", () => {
    isDragging = false;
});

window.addEventListener("mousemove", (e) => {

    if (!isDragging) return;

    const rect = container.getBoundingClientRect();

    let position = e.clientX - rect.left;

    if (position < 0)
        position = 0;

    if (position > rect.width)
        position = rect.width;

    const percentage =
        (position / rect.width) * 100;

    overlay.style.width = percentage + "%";
    slider.style.left = percentage + "%";
});