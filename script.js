const memories = [
    {
        title: "A Moment worth remembering",
        caption: "when we started meeting daily early morning 💗",
        image: "photos/photo1.jpg"
    },
    {
        title: "Little Things",
        caption: "our ice cream treats. Literally one of my favrt thing 🌸",
        image: "photos/photo2.jpg"
    },
    {
        title: "Pure Happiness",
        caption: "Keep collecting reasons to smile. ✨",
        image: "photos/photo3.jpg"
    },
    {
        title: "Unforgettable",
        caption: "Some memories never fade. 💜",
        image: "photos/photo4.jpg"
    },
    {
        title: "Our Special Moments",
        caption: "stay mine forever. 💐",
        image: "photos/photo5.jpg"
    }
];

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
    screens.forEach(screen => {
        screen.hidden = true;
    });

    document.getElementById(screenId).hidden = false;
}

// Welcome → Cake
document.getElementById("startButton").addEventListener("click", () => {
    showScreen("cakeScreen");
});

// Cake → Balloons
document.getElementById("cakeContinueButton").addEventListener("click", () => {
    showScreen("balloonScreen");
});

// Balloon messages
const balloons = document.querySelectorAll(".balloon");
const balloonPopup = document.getElementById("balloonPopup");
const balloonMessage = document.getElementById("balloonMessage");

balloons.forEach(balloon => {
    balloon.addEventListener("click", () => {
        balloonMessage.textContent = balloon.dataset.message;
        balloonPopup.hidden = false;
    });
});

document.getElementById("closePopupButton").addEventListener("click", () => {
    balloonPopup.hidden = true;
});

balloonPopup.addEventListener("click", event => {
    if (event.target === balloonPopup) {
        balloonPopup.hidden = true;
    }
});

// Balloons → Memory Lane
document.getElementById("balloonContinueButton").addEventListener("click", () => {
    showScreen("galleryScreen");
});

// Memory gallery
let currentMemory = 0;

const memoryImage = document.getElementById("memoryImage");
const memoryTitle = document.getElementById("memoryTitle");
const memoryCaption = document.getElementById("memoryCaption");
const memoryCounter = document.getElementById("memoryCounter");
const galleryDots = document.getElementById("galleryDots");

function displayMemory() {
    const memory = memories[currentMemory];

    memoryImage.src = memory.image;
    memoryTitle.textContent = memory.title;
    memoryCaption.textContent = memory.caption;
    memoryCounter.textContent = `${currentMemory + 1} / ${memories.length}`;

    galleryDots.innerHTML = "";

    memories.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.classList.add("gallery-dot");

        if (index === currentMemory) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", () => {
            currentMemory = index;
            displayMemory();
        });

        galleryDots.appendChild(dot);
    });
}

document.getElementById("nextButton").addEventListener("click", () => {
    currentMemory = (currentMemory + 1) % memories.length;
    displayMemory();
});

document.getElementById("prevButton").addEventListener("click", () => {
    currentMemory = (currentMemory - 1 + memories.length) % memories.length;
    displayMemory();
});

displayMemory();

// Memory Lane → Birthday Letter
document.getElementById("letterButton").addEventListener("click", () => {
    showScreen("letterScreen");
});

// Open birthday letter
document.getElementById("openLetterButton").addEventListener("click", () => {
    document.getElementById("birthdayLetter").hidden = false;
    document.getElementById("letterEnvelope").hidden = true;
    document.getElementById("openLetterButton").hidden = true;
});

// Close birthday letter
document.getElementById("letterCloseButton").addEventListener("click", () => {
    document.getElementById("birthdayLetter").hidden = true;
    document.getElementById("letterEnvelope").hidden = false;
    document.getElementById("openLetterButton").hidden = false;
});