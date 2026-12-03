
// BIRTHDAY COUNTDOWN

function updateCountdown() {

    const birthday = new Date(
        "December 11, 2026 00:00:00"
    ).getTime();

    const now = new Date().getTime();

    const distance = birthday - now;

    const countdown = document.getElementById("countdown");

    if (!countdown) return;

    if (distance <= 0) {
        countdown.innerHTML =
            "HAPPY 21ST BIRTHDAY PRINCESS! 🎂";
        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    countdown.innerHTML =
        days + " Days " +
        hours + " Hours " +
        minutes + " Minutes " +
        seconds + " Seconds";
}

updateCountdown();
setInterval(updateCountdown, 1000);


// BACKGROUND MUSIC

function toggleMusic() {
    const music = document.getElementById("birthdayMusic");

    if (music.paused) {
        music.play().catch(function(error) {
            alert("Music could not play. Check the MP3 file.");
        });
    } else {
        music.pause();
    }
}


// SURPRISE GIFT

function openGift() {

    const gift = document.getElementById("giftMessage");

    if (!gift) return;

    gift.classList.toggle("show");

}


// WELCOME SCREEN

function enterBirthday() {

    const welcome =
        document.getElementById("welcomeScreen");
createConfetti();
    createFloatingHearts();
    if (welcome) {
        welcome.classList.add("hide");
    }

    const colours = [
        "#ff69b4",
        "#d8a1ff",
        "#ffd700",
        "#ffffff"
    ];

    for (let i = 0; i < 60; i++) {

        const confetti = document.createElement("span");

        confetti.className = "confetti";

        confetti.innerHTML = "✦";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.color =
            colours[Math.floor(Math.random() * colours.length)];

        confetti.style.animationDelay =
            Math.random() * 3 + "s";

        document.body.appendChild(confetti);

        setTimeout(function() {
            confetti.remove();
        }, 5000);
    }
}
function openGift() {
    
    alert("Your special birthday gift is coming soon, Princess! 💗👑");
}
function openSurprise() {
    const message = document.getElementById("surpriseMessage");
    message.classList.toggle("show");
}
function createConfetti() {
    const colors = ["#ff69b4", "#ffd700", "#ffb6c1", "#ffffff"];
    const shapes = ["💗", "✨", "🎀", "●"];

    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("span");

        confetti.className = "confetti";

        confetti.innerHTML =
            shapes[Math.floor(Math.random() * shapes.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        confetti.style.fontSize =
            (Math.random() * 12 + 10) + "px";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}
function createFloatingHearts() {
    const hearts = ["💗", "💕", "💖", "💓"];

    setInterval(function() {
        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.innerHTML = hearts[
            Math.floor(Math.random() * hearts.length)
        ];

        heart.style.left = Math.random() * 100 + "vw";

        document.body.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        }, 7000);

    }, 800);
}
const welcomeText = "Welcome to Your Magical Birthday World, Concillia Mayera! 👑💗";

let letterIndex = 0;

function typeWelcomeMessage() {
    const heading = document.getElementById("welcomeTitle");

    if (!heading) return;

    if (letterIndex < welcomeText.length) {
        heading.textContent += welcomeText.charAt(letterIndex);
        letterIndex++;

        setTimeout(typeWelcomeMessage, 100);
    }
}

typeWelcomeMessage();
function openLetter() {
    const letter = document.getElementById("letterMessage");
    letter.classList.toggle("show");
}
function showImage(image) {
    let newWindow = window.open("");
    newWindow.document.write(`
        <html>
        <body style="margin:0; background:#ffe6f2; text-align:center;">
            <img src="${image.src}"
                 style="max-width:95%; max-height:95vh; margin-top:20px;">
        </body>
        </html>
    `);
}
const romanticText = "You are more than a best friend. You are a blessing in my life. Thank you for being there through everything. May your 21st year bring you endless happiness, love and success. I love you always! 💗👑";

let messageIndex = 0;

function typeRomanticMessage() {
    if (messageIndex < romanticText.length) {
        document.getElementById("typingMessage").innerHTML += romanticText.charAt(messageIndex);
        messageIndex++;
        setTimeout(typeRomanticMessage, 60);
    }
}

typeRomanticMessage();
const birthdayPhotos = [
    "birthday.jpg",
    "photo2.jpg",
    "photo3.jpg",
    "photo4.jpg"
];

let currentSlide = 0;

function showSlide() {
    document.getElementById("slideImage").src =
        birthdayPhotos[currentSlide];
}

function nextSlide() {
    currentSlide++;

    if (currentSlide >= birthdayPhotos.length) {
        currentSlide = 0;
    }

    showSlide();
}

function previousSlide() {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = birthdayPhotos.length - 1;
    }

    showSlide();
}
setInterval(nextSlide, 3000);
function blowCandles() {
    let flames = document.querySelectorAll(".flame");

    flames.forEach(function(flame) {
        flame.style.display = "none";
    });

    document.getElementById("cakeMessage").innerHTML =
        "Your birthday wish is coming true! 💗✨";
}