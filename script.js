
const bookElement = document.getElementById("book");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageCounter = document.getElementById("pageCounter");

const musicBtn = document.getElementById("musicBtn");
const backgroundMusic = document.getElementById("backgroundMusic");

// CREATE FLIPBOOK
const pageFlip = new St.PageFlip(bookElement, {
    width: 350,
    height: 500,

    size: "stretch",

    minWidth: 280,
    maxWidth: 1000,

    minHeight: 400,
    maxHeight: 1400,

    showCover: true,

    // Always show two pages when the book is open
    usePortrait: false,

    startPage: 0,

    drawShadow: true,
    maxShadowOpacity: 0.5,

    flippingTime: 1000,

    useMouseEvents: true,
    mobileScrollSupport: false,

    autoSize: true
});

// LOAD YOUR EXISTING HTML PAGES
pageFlip.loadFromHTML(
    document.querySelectorAll(".page")
);

// PAGE COUNTER
function updatePageCounter(index) {
    const totalPages = pageFlip.getPageCount();

    if (index === 0) {
        pageCounter.textContent = "Cover";
    } else if (index === totalPages - 1) {
        pageCounter.textContent = "Back Cover";
    } else {
        pageCounter.textContent = `Page ${index} of ${totalPages - 2}`;
    }
}

updatePageCounter(0);

// UPDATE WHEN PAGE FLIPS
pageFlip.on("flip", (event) => {
    updatePageCounter(event.data);
});

// NEXT BUTTON
nextBtn.addEventListener("click", () => {
    pageFlip.flipNext();
});

// PREVIOUS BUTTON
prevBtn.addEventListener("click", () => {
    pageFlip.flipPrev();
});

// BACKGROUND MUSIC
musicBtn.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        try {
            await backgroundMusic.play();
        } catch (error) {
            console.error("Music playback failed:", error);
        }
    } else {
        backgroundMusic.pause();
    }
});

// MUSIC BUTTON STATUS
backgroundMusic.addEventListener("play", () => {
    musicBtn.textContent = "♫ Pause Music";
});

backgroundMusic.addEventListener("pause", () => {
    musicBtn.textContent = "♫ Play Music";
});

// KEYBOARD NAVIGATION
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        pageFlip.flipNext();
    }

    if (event.key === "ArrowLeft") {
        pageFlip.flipPrev();
    }
});
