// MUSIC

const music = document.getElementById("music");

const musicBtn = document.getElementById("musicBtn");

let playing = false;

function toggleMusic() {

    if (!playing) {

        music.play().then(() => {

            playing = true;

            musicBtn.innerHTML = "♫";

        }).catch(() => {

            alert("Добавь Aikyn.mp3 в папку сайта!");

        });

    } else {

        music.pause();

        playing = false;

        musicBtn.innerHTML = "♪";

    }

}

function toggleMusic() {

    const music = document.getElementById("music");

    const button = document.getElementById("musicBtn");

    if (music.paused) {

        music.play();

        button.innerHTML = "♫ Playing";

    } else {

        music.pause();

        button.innerHTML = "♫";
    }
}

// GIFT

function openGift() {

    const message = document.getElementById("giftMessage");

    const gift = document.querySelector(".gift");

    message.classList.toggle("opened");

    if (message.classList.contains("opened")) {

        gift.innerHTML = "💝";

        createHearts(20);

    } else {

        gift.innerHTML = "🎁";

    }

}

// FLOATING HEARTS

function createHearts(amount) {

    for (let i = 0; i < amount; i++) {

        setTimeout(() => {

            const heart = document.createElement("div");

            heart.innerHTML = ["♡", "♥️", "୨୧", "✧"][

                Math.floor(Math.random() * 4)

            ];

            heart.style.position = "fixed";

            heart.style.left = Math.random() * 100 + "vw";

            heart.style.bottom = "-30px";

            heart.style.color = "#d887a4";

            heart.style.fontSize = "25px";

            heart.style.pointerEvents = "none";

            heart.style.zIndex = "100";

            document.body.appendChild(heart);

            heart.animate([

                { transform: "translateY(0)", opacity: 1 },

                { transform: "translateY(-100vh)", opacity: 0 }

            ], {

                duration: 4000,

                easing: "linear"

            });

            setTimeout(() => heart.remove(), 4000);
        }, i * 100);
    }
}

function showSurprise() {

    const secret = document.getElementById("secret");

    secret.innerHTML = `

        🎀 Асылай, помни всегда:

        ты заслуживаешь всего самого прекрасного

        в этом мире! Я бесконечно рада, что ты есть.

        Пусть наша дружба длится ещё очень-очень долго.

        Ты — моя особенная девочка! ♡

    `;

}

// Падающие сердечки

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "♡";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    heart.style.animationDuration = (4 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 500);

// Увеличение фотографии при нажатии

document.querySelectorAll(".photo-grid img").forEach(photo => {

    photo.addEventListener("click", () => {

        const viewer = document.createElement("div");

        viewer.style.cssText = `

            position: fixed;

            inset: 0;

            background: rgba(80, 30, 50, 0.9);

            display: flex;

            justify-content: center;

            align-items: center;

            z-index: 1000;

            cursor: pointer;

            padding: 20px;

        `;

        const bigPhoto = document.createElement("img");

        bigPhoto.src = photo.src;

        bigPhoto.style.cssText = `

            max-width: 90%;

            max-height: 85vh;

            object-fit: contain;

            border: 7px solid white;

            border-radius: 8px;

        `;

        viewer.appendChild(bigPhoto);

        document.body.appendChild(viewer);

        viewer.addEventListener("click", () => {
            viewer.remove();
        });
    });
});