
// ==============================
// WHATSAPP APPOINTMENT BOOKING
// ==============================

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const service = document.getElementById("serviceType").value;
    const date = document.getElementById("eventDate").value;
    const location = document.getElementById("eventLocation").value.trim();
    const requirements = document.getElementById("requirements").value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    const message =
`Hello Bharathajothi!

I would like to enquire about an appointment.

Name: ${name}
Mobile: ${phone}
Service: ${service}
Event Date: ${date}
Event Location: ${location}
Additional Requirements: ${requirements || "None"}

Please share the availability and booking details.

Thank you!`;

    const whatsappNumber = "916379918558";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});


/* ==============================
   GALLERY IMAGE ZOOM
============================== */

document.addEventListener("DOMContentLoaded", function () {

    const galleryImages = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("imageLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeLightbox = document.getElementById("closeLightbox");

    // Check elements
    if (!lightbox || !lightboxImage || !closeLightbox) {
        console.error("Lightbox HTML elements missing!");
        return;
    }

    // Open image
    galleryImages.forEach(function (image) {

        image.style.cursor = "zoom-in";

        image.addEventListener("click", function () {
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
            lightbox.style.display = "flex";
        });

    });

    // Close button
    closeLightbox.addEventListener("click", function () {
        lightbox.style.display = "none";
    });

    // Close outside image
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            lightbox.style.display = "none";
        }
    });

    // Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            lightbox.style.display = "none";
        }
    });

    console.log("Gallery Zoom Ready:", galleryImages.length);

});
