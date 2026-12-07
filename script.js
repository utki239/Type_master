const quotes = [
    "Success is not final failure is not fatal it is the courage to continue that counts.",
    "Technology is best when it brings people together and helps solve important problems.",
    "The future depends on what you do today and every action matters.",
    "Practice makes progress and consistency creates extraordinary results over time.",
    "Learning never exhausts the mind and curiosity keeps people growing forever.",
    "Typing is a valuable skill that becomes stronger through focused practice.",
    "Discipline is choosing between what you want now and what you want most.",
    "Small improvements every day eventually lead to remarkable achievements."
];

const quoteElement = document.getElementById("quote");
const hiddenInput = document.getElementById("hiddenInput");

const timerElement = document.getElementById("timer");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");

const progressFill = document.getElementById("progressFill");

const resultOverlay = document.getElementById("resultOverlay");

const finalWPM = document.getElementById("finalWPM");
const finalAccuracy = document.getElementById("finalAccuracy");
const finalChars = document.getElementById("finalChars");
const rankElement = document.getElementById("rank");

const restartBtn = document.getElementById("restartBtn");
const tryAgainBtn = document.getElementById("tryAgainBtn");

const modeButtons = document.querySelectorAll(".mode");

let timer = 60;
let maxTime = 60;

let started = false;
let interval = null;

let currentIndex = 0;
let mistakes = 0;
let typedChars = 0;

let currentQuote = "";

/* -------------------------- */
/* INITIALIZE QUOTE */
/* -------------------------- */

function loadQuote() {

    currentQuote =
        quotes[Math.floor(Math.random() * quotes.length)];

    quoteElement.innerHTML = "";

    currentQuote.split("").forEach(char => {

        const span = document.createElement("span");

        span.innerText = char;

        quoteElement.appendChild(span);

    });

    quoteElement.children[0].classList.add("current");

}

loadQuote();

/* -------------------------- */
/* MODE SELECTION */
/* -------------------------- */

modeButtons.forEach(button => {

    button.addEventListener("click", () => {

        modeButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        maxTime = parseInt(button.dataset.time);

        timer = maxTime;

        timerElement.innerText = timer;

        resetTest();
    });

});

/* -------------------------- */
/* FOCUS INPUT */
/* -------------------------- */

document.addEventListener("click", () => {
    hiddenInput.focus();
});

hiddenInput.focus();

/* -------------------------- */
/* START TIMER */
/* -------------------------- */

function startTimer() {

    interval = setInterval(() => {

        timer--;

        timerElement.innerText = timer;

        progressFill.style.width =
            ((maxTime - timer) / maxTime) * 100 + "%";

        updateWPM();

        if (timer <= 0) {

            finishTest();

        }

    }, 1000);

}

/* -------------------------- */
/* TYPING */
/* -------------------------- */

hiddenInput.addEventListener("input", () => {

    if (!started) {

        started = true;

        startTimer();

    }

    const characters =
        quoteElement.querySelectorAll("span");

    const inputValue =
        hiddenInput.value;

    currentIndex =
        inputValue.length;

    typedChars = currentIndex;

    mistakes = 0;

    characters.forEach((char, index) => {

        char.classList.remove(
            "correct",
            "wrong",
            "current"
        );

        const typedCharacter =
            inputValue[index];

        if (typedCharacter == null) {

            return;

        }

        if (typedCharacter === char.innerText) {

            char.classList.add("correct");

        } else {

            char.classList.add("wrong");

            mistakes++;

        }

    });

    if (characters[currentIndex]) {

        characters[currentIndex]
        .classList.add("current");

    }

    updateAccuracy();

    updateWPM();

    if (
        currentIndex >= currentQuote.length
    ) {

        finishTest();

    }

});

/* -------------------------- */
/* ACCURACY */
/* -------------------------- */

function updateAccuracy() {

    if (typedChars === 0) {

        accuracyElement.innerText = "100%";

        return;

    }

    let accuracy = Math.round(

        ((typedChars - mistakes)
        / typedChars)

        * 100

    );

    accuracyElement.innerText =
        accuracy + "%";

}

/* -------------------------- */
/* WPM */
/* -------------------------- */

function updateWPM() {

    let elapsedMinutes =

        (maxTime - timer) / 60;

    if (elapsedMinutes <= 0) {

        wpmElement.innerText = "0";

        return;

    }

    let wordsTyped =

        (typedChars - mistakes) / 5;

    let wpm =

        Math.round(

            wordsTyped /
            elapsedMinutes

        );

    if (wpm < 0) {

        wpm = 0;

    }

    wpmElement.innerText = wpm;

}

/* -------------------------- */
/* FINISH TEST */
/* -------------------------- */

function finishTest() {

    clearInterval(interval);

    hiddenInput.disabled = true;

    let finalWpmValue =
        parseInt(wpmElement.innerText);

    let finalAccuracyValue =
        accuracyElement.innerText;

    finalWPM.innerText =
        finalWpmValue;

    finalAccuracy.innerText =
        finalAccuracyValue;

    finalChars.innerText =
        typedChars;

    let rank = "🐣 Beginner";

    if (finalWpmValue >= 20)
        rank = "🥉 Intermediate";

    if (finalWpmValue >= 40)
        rank = "🥈 Advanced";

    if (finalWpmValue >= 60)
        rank = "🏆 Typing Master";

    if (finalWpmValue >= 90)
        rank = "👑 Keyboard Legend";

    rankElement.innerText = rank;

    resultOverlay.classList.remove("hidden");

}

/* -------------------------- */
/* RESET */
/* -------------------------- */

function resetTest() {

    clearInterval(interval);

    started = false;

    hiddenInput.disabled = false;

    hiddenInput.value = "";

    currentIndex = 0;

    mistakes = 0;

    typedChars = 0;

    timer = maxTime;

    timerElement.innerText = timer;

    wpmElement.innerText = "0";

    accuracyElement.innerText = "100%";

    progressFill.style.width = "0%";

    loadQuote();

    hiddenInput.focus();

}

/* -------------------------- */
/* BUTTONS */
/* -------------------------- */

restartBtn.addEventListener(
    "click",
    resetTest
);

tryAgainBtn.addEventListener(
    "click",
    () => {

        resultOverlay.classList.add(
            "hidden"
        );

        resetTest();

    }
);