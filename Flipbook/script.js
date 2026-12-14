
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. GET HTML ELEMENTS
    // ==========================================

    const bookElement = document.getElementById("book");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const pageCounter = document.getElementById("pageCounter");

    const musicBtn = document.getElementById("musicBtn");
    const backgroundMusic = document.getElementById("backgroundMusic");

    // Make sure the book element exists
    if (!bookElement) {
        console.error("Book element was not found.");
        return;
    }


    // ==========================================
    // 2. FLIPBOOK SETTINGS
    // ==========================================

    const pageFlip = new St.PageFlip(bookElement, {

        // Dimensions of ONE page
        width: 400,
        height: 540,

        // Allow the book to resize with its container
        size: "stretch",

        minWidth: 280,
        maxWidth: 400,

        minHeight: 350,
        maxHeight: 540,

        // Show the cover as a single page
        showCover: true,

        // Automatically switch between landscape
        // and portrait depending on screen width
        usePortrait: true,

        // Page appearance
        drawShadow: true,
        maxShadowOpacity: 0.25,

        // Animation
        flippingTime: 1000,

        // Enable mouse and touch interactions
        useMouseEvents: true,
        mobileScrollSupport: true,

        // Responsive behavior
        autoSize: true,

        // Start at the cover
        startPage: 0
    });


    // ==========================================
    // 3. LOAD THE PAGES
    // ==========================================

    const pages = document.querySelectorAll(".page");

    pageFlip.loadFromHTML(pages);


    // ==========================================
    // 4. PAGE COUNTER
    // ==========================================

    function updatePageCounter() {

        const currentPage = pageFlip.getCurrentPageIndex();
        const totalPages = pageFlip.getPageCount();

        if (!pageCounter) return;

        if (currentPage === 0) {

            pageCounter.textContent = "Cover";

        } else if (currentPage === totalPages - 1) {

            pageCounter.textContent = "Back Cover";

        } else {

            pageCounter.textContent =
                `Page ${currentPage} of ${totalPages - 2}`;

        }
    }

    // Update counter whenever a page finishes flipping
    pageFlip.on("flip", updatePageCounter);

    // Initial counter
    updatePageCounter();


    // ==========================================
    // 5. PREVIOUS AND NEXT BUTTONS
    // ==========================================

    if (prevBtn) {

        prevBtn.addEventListener("click", () => {
            pageFlip.flipPrev();
        });

    }

    if (nextBtn) {

        nextBtn.addEventListener("click", () => {
            pageFlip.flipNext();
        });

    }


    // ==========================================
    // 6. KEYBOARD NAVIGATION
    // ==========================================

    document.addEventListener("keydown", (event) => {

        // Avoid triggering navigation while typing
        if (
            event.target.tagName === "INPUT" ||
            event.target.tagName === "TEXTAREA"
        ) {
            return;
        }

        if (event.key === "ArrowRight") {

            pageFlip.flipNext();

        } else if (event.key === "ArrowLeft") {

            pageFlip.flipPrev();

        }

    });


    // ==========================================
    // 7. BACKGROUND MUSIC
    // ==========================================

    if (musicBtn && backgroundMusic) {

        // Start with music paused
        backgroundMusic.pause();

        musicBtn.textContent = "♫ Play Music";

        musicBtn.addEventListener("click", async () => {

            try {

                if (backgroundMusic.paused) {

                    await backgroundMusic.play();

                    musicBtn.textContent = "♫ Pause Music";

                } else {

                    backgroundMusic.pause();

                    musicBtn.textContent = "♫ Play Music";

                }

            } catch (error) {

                console.error("Unable to play music:", error);

                musicBtn.textContent = "♫ Play Music";

                alert(
                    "Music could not be played. Please check your music file."
                );

            }

        });

        // Update button if music is paused or played elsewhere
        backgroundMusic.addEventListener("pause", () => {
            musicBtn.textContent = "♫ Play Music";
        });

        backgroundMusic.addEventListener("play", () => {
            musicBtn.textContent = "♫ Pause Music";
        });

    }


    // ==========================================
    // 8. INITIALIZE
    // ==========================================

    console.log("Digital flipbook successfully initialized!");

});
