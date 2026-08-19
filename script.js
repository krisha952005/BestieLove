/* =====================================
   BESTIE LOVE ANIMATION + MUSIC
===================================== */


/* =====================================
   ELEMENTS
===================================== */

const startBtn =
    document.getElementById("start-btn");

const startScreen =
    document.getElementById("start-screen");

const loveScreen =
    document.getElementById("love-screen");

const pucchuScreen =
    document.getElementById("pucchu-screen");

const finalScreen =
    document.getElementById("final-screen");

const heartsContainer =
    document.getElementById("hearts-container");

const sparklesContainer =
    document.getElementById("sparkles-container");

const bgMusic =
    document.getElementById("bgMusic");


/* =====================================
   MUSIC SETTINGS
===================================== */

if (bgMusic) {

    bgMusic.volume = 0.25;

    bgMusic.currentTime = 0;

    const musicPromise =
        bgMusic.play();

}


/* =====================================
   HEART CREATION
===================================== */

function createHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add("floating-heart");

    const hearts = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💓",
        "💞",
        "💘"
    ];

    heart.innerText =
        hearts[
            Math.floor(
                Math.random() * hearts.length
            )
        ];


    const leftPosition =
        Math.random() * 100;

    const duration =
        4 + Math.random() * 4;


    heart.style.left =
        leftPosition + "%";

    heart.style.animationDuration =
        duration + "s";


    const size =
        18 + Math.random() * 25;

    heart.style.fontSize =
        size + "px";


    heartsContainer.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, duration * 1000);

}


/* =====================================
   SPARKLE CREATION
===================================== */

function createSparkle() {

    const sparkle =
        document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.innerText = "✨";


    sparkle.style.left =
        Math.random() * 95 + "%";

    sparkle.style.top =
        Math.random() * 95 + "%";


    sparklesContainer.appendChild(
        sparkle
    );


    setTimeout(() => {

        sparkle.remove();

    }, 1500);

}


/* =====================================
   CONTINUOUS EFFECTS
===================================== */

let heartInterval = null;

let sparkleInterval = null;


function startEffects() {

    heartInterval =
        setInterval(
            createHeart,
            350
        );


    sparkleInterval =
        setInterval(
            createSparkle,
            500
        );

}


/* =====================================
   STOP EFFECTS
===================================== */

function stopEffects() {

    if (heartInterval) {

        clearInterval(
            heartInterval
        );

        heartInterval = null;

    }


    if (sparkleInterval) {

        clearInterval(
            sparkleInterval
        );

        sparkleInterval = null;

    }

}


/* =====================================
   SCREEN CHANGE
===================================== */

function showScreen(screen) {

    document
        .querySelectorAll(".screen")
        .forEach(element => {

            element.classList.remove(
                "active"
            );

        });


    screen.classList.add(
        "active"
    );

}


/* =====================================
   VOICE FUNCTION
===================================== */

function speak(text) {

    if (
        !("speechSynthesis" in window)
    ) {

        return;

    }


    window.speechSynthesis.cancel();


    const voice =
        new SpeechSynthesisUtterance(
            text
        );


    voice.lang = "en-US";

    voice.rate = 0.85;

    voice.pitch = 1.25;

    voice.volume = 1;


    window.speechSynthesis.speak(
        voice
    );

}


/* =====================================
   START BUTTON
===================================== */

startBtn.addEventListener(
    "click",
    function () {


        /* =================================
           START MUSIC
        ================================= */

        if (bgMusic) {

            bgMusic.volume = 0.25;

            bgMusic.currentTime = 0;


            const musicPromise =
                bgMusic.play();


            if (
                musicPromise !== undefined
            ) {

                musicPromise.catch(
                    function(error) {

                        console.log(
                            "Music could not start:",
                            error
                        );

                    }
                );

            }

        }


        /* =================================
           START HEARTS + SPARKLES
        ================================= */

        startEffects();


        /* =================================
           LOVE SCREEN
        ================================= */

        showScreen(
            loveScreen
        );


        /* =================================
           VOICE 1
        ================================= */

        speak(
            "Love youuu Madamjii"
        );


        /* =================================
           AFTER 4 SECONDS
           KUCHCHU PUCCHUU
        ================================= */

        setTimeout(
            function () {

                showScreen(
                    pucchuScreen
                );


                speak(
                    "Kuchchu Pucchuuu"
                );

            },
            4000
        );


        /* =================================
           AFTER 8 SECONDS
           FINAL SCREEN
        ================================= */

        setTimeout(
            function () {

                showScreen(
                    finalScreen
                );


                speak(
                    "You are my best friend forever"
                );

            },
            8000
        );


        /* =================================
           AFTER 13 SECONDS
           STOP EFFECTS
        ================================= */

        setTimeout(
            function () {

                stopEffects();

            },
            13000
        );


    }
);