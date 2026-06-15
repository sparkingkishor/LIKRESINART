document.addEventListener("DOMContentLoaded", () => {
    // Detect which video is active based on screen size
    const isMobile = window.matchMedia("(max-aspect-ratio: 1/1)").matches;
    const activeVideo = isMobile 
        ? document.getElementById("welcome-video-mobile") 
        : document.getElementById("welcome-video-desktop");

    const overlay = document.getElementById("video-overlay");
    const mainContent = document.getElementById("main-content");

    // Play the video automatically
    activeVideo.play().catch(error => {
        console.log("Autoplay blocked. Waiting for user interaction.");
        // If browser blocks autoplay, clicking anywhere starts it
        document.body.addEventListener('click', () => activeVideo.play(), { once: true });
    });

    // When the 9-11 second video ends, show the website
    activeVideo.onended = () => {
        overlay.classList.add("hidden");
        mainContent.classList.remove("hidden");
    };

    // Handle Form Submission to Owner's WhatsApp
    const form = document.getElementById("order-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const customerWhatsapp = document.getElementById("whatsapp").value;
        const selectedProduct = document.getElementById("product").value;
        
        // YOUR WHATSAPP NUMBER (Include country code, no spaces or '+' sign. E.g., 919876543210)
        const ownerNumber = "+919042460692"; 
        
        // Construct the message text
        const message = `*New Order Alert for LIK RESIN ART*%0A%0A` +
                        `• *Customer No:* ${customerWhatsapp}%0A` +
                        `• *Product:* ${selectedProduct}`;
        
        // Open WhatsApp chat with the pre-filled order summary
        window.open(`https://wa.me/${ownerNumber}?text=${message}`, '_blank');
    });
});
