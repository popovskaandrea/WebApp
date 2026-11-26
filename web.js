// Користиме let за да можат да се менуваат
let currentImages = [];
let currentIndex = 0;

function openProgram(imageArray) {
    console.log("Функцијата е повикана со слики:", imageArray);

    currentImages = imageArray;
    currentIndex = 0;

    const modal = document.getElementById('gymModal');
    const fullImg = document.getElementById('FullImage');

    if (modal && fullImg) {
        fullImg.src = currentImages[currentIndex];
        modal.style.display = 'flex'; // Користиме flex за подобро центрирање
    } else {
        console.error("Елементите gymModal или FullImage не се најдени во HTML!");
    }
}

function changeImage(step) {
    if (currentImages.length === 0) return;

    currentIndex += step;

    if (currentIndex >= currentImages.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = currentImages.length - 1;

    document.getElementById('FullImage').src = currentImages[currentIndex];
}

function closeModal() {
    document.getElementById('gymModal').style.display = 'none';
}
