
// =================================
// BHARATHAJOTHI - FULL GALLERY
// =================================

const photos = [
    // Bridal
    { src: "assets/images/bridal/bridal-1.png", category: "Bridal", title: "Bridal Makeup" },
    { src: "assets/images/bridal/bridal-2.png", category: "Bridal", title: "Bridal Makeup" },
    { src: "assets/images/bridal/bridal-3.png", category: "Bridal", title: "Bridal Makeup" },
    { src: "assets/images/bridal/bridal-4.png", category: "Bridal", title: "Bridal Makeup" },
    { src: "assets/images/bridal/bridal-5.png", category: "Bridal", title: "Bridal Makeup" },
    { src: "assets/images/bridal/bridal-6.png", category: "Bridal", title: "Bridal Makeup" },
    { src: "assets/images/bridal/bridal-7.png", category: "Bridal", title: "Bridal Makeup" },

    // Engagement
    { src: "assets/images/engagement/engagement-1.png", category: "Engagement", title: "Engagement Makeup" },
    { src: "assets/images/engagement/engagement-2.png", category: "Engagement", title: "Engagement Makeup" },
    { src: "assets/images/engagement/engagement-3.png", category: "Engagement", title: "Engagement Makeup" },
    { src: "assets/images/engagement/engagement-4.png", category: "Engagement", title: "Engagement Makeup" },
    { src: "assets/images/engagement/engagement-5.png", category: "Engagement", title: "Engagement Makeup" },
    { src: "assets/images/engagement/engagement-6.png", category: "Engagement", title: "Engagement Makeup" },
    { src: "assets/images/engagement/engagement-7.png", category: "Engagement", title: "Engagement Makeup" },

    // Mehendi
    { src: "assets/images/mehendi/mehendi-1.png", category: "Mehendi", title: "Mehendi Art" },
    { src: "assets/images/mehendi/mehendi-2.png", category: "Mehendi", title: "Mehendi Art" },
    { src: "assets/images/mehendi/mehendi-3.png", category: "Mehendi", title: "Mehendi Art" },
    { src: "assets/images/mehendi/mehendi-4.png", category: "Mehendi", title: "Mehendi Art" },
    { src: "assets/images/mehendi/mehendi-5.png", category: "Mehendi", title: "Mehendi Art" },
    { src: "assets/images/mehendi/mehendi-6.png", category: "Mehendi", title: "Mehendi Art" },
    { src: "assets/images/mehendi/mehendi-7.png", category: "Mehendi", title: "Mehendi Art" },

    // Party
    { src: "assets/images/party/party-1.png", category: "Party", title: "Party Makeup" },
    { src: "assets/images/party/party-2.png", category: "Party", title: "Party Makeup" },
    { src: "assets/images/party/party-3.png", category: "Party", title: "Party Makeup" },
    { src: "assets/images/party/party-4.png", category: "Party", title: "Party Makeup" },
    { src: "assets/images/party/party-5.png", category: "Party", title: "Party Makeup" },
    { src: "assets/images/party/party-6.png", category: "Party", title: "Party Makeup" },
    { src: "assets/images/party/party-7.png", category: "Party", title: "Party Makeup" }
];

const fullGallery = document.getElementById("fullGallery");

// Create category filters
const filterContainer = document.createElement("div");
filterContainer.className = "gallery-filters";

const categories = ["All", "Bridal", "Engagement", "Mehendi", "Party"];

categories.forEach(category => {
    const button = document.createElement("button");

    button.textContent = category;
    button.className = "filter-btn";

    if (category === "All") {
        button.classList.add("active");
    }

    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        displayPhotos(category);
    });

    filterContainer.appendChild(button);
});

fullGallery.before(filterContainer);

// Display photos
function displayPhotos(category = "All") {

    fullGallery.innerHTML = "";

    const filteredPhotos = category === "All"
        ? photos
        : photos.filter(photo => photo.category === category);

    filteredPhotos.forEach(photo => {

        const card = document.createElement("div");
        card.className = "gallery-card";

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.title;
        img.loading = "lazy";

        const overlay = document.createElement("div");
        overlay.className = "gallery-overlay";

        const heading = document.createElement("h3");
        heading.textContent = photo.title;

        overlay.appendChild(heading);
        card.appendChild(img);
        card.appendChild(overlay);

        fullGallery.appendChild(card);

    });
}

// Initial display
displayPhotos();

console.log("Full Gallery Loaded:", photos.length);

/* =================================
   FULL SCREEN IMAGE VIEWER
================================= */

let currentPhotoIndex = 0;

const galleryLightbox = document.getElementById("galleryLightbox");
const lightboxPhoto = document.getElementById("lightboxPhoto");
const lightboxCounter = document.getElementById("lightboxCounter");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

// Update image
function showLightboxImage() {

    const photo = photos[currentPhotoIndex];

    lightboxPhoto.src = photo.src;
    lightboxPhoto.alt = photo.title;

    lightboxCounter.textContent =
        `${currentPhotoIndex + 1} / ${photos.length} - ${photo.title}`;

}

// Open image
fullGallery.addEventListener("click", function (event) {

    const card = event.target.closest(".gallery-card");

    if (!card) return;

    const image = card.querySelector("img");

    currentPhotoIndex = photos.findIndex(photo =>
        photo.src === image.getAttribute("src")
    );

    if (currentPhotoIndex === -1) return;

    showLightboxImage();

    galleryLightbox.classList.add("active");

    document.body.style.overflow = "hidden";

});

// Close viewer
function closeGalleryLightbox() {

    galleryLightbox.classList.remove("active");

    document.body.style.overflow = "";

}

// Previous image
function previousPhoto() {

    currentPhotoIndex =
        (currentPhotoIndex - 1 + photos.length) % photos.length;

    showLightboxImage();

}

// Next image
function nextPhoto() {

    currentPhotoIndex =
        (currentPhotoIndex + 1) % photos.length;

    showLightboxImage();

}

// Button events
lightboxClose.addEventListener("click", closeGalleryLightbox);

lightboxPrev.addEventListener("click", previousPhoto);

lightboxNext.addEventListener("click", nextPhoto);

// Close by clicking outside image
galleryLightbox.addEventListener("click", function (event) {

    if (event.target === galleryLightbox) {
        closeGalleryLightbox();
    }

});

// Keyboard controls
document.addEventListener("keydown", function (event) {

    if (!galleryLightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeGalleryLightbox();
    }

    if (event.key === "ArrowRight") {
        nextPhoto();
    }

    if (event.key === "ArrowLeft") {
        previousPhoto();
    }

});

console.log("Gallery Lightbox Ready!");
