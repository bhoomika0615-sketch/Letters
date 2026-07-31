/*=========================================================
    WHISPERS BETWEEN PAGES
    LETTER.JS
=========================================================*/


/*=========================================================
    ELEMENTS
=========================================================*/

const letterDate = document.getElementById("letterDate");

const letterQuote = document.getElementById("letterQuote");

const letterBody = document.getElementById("letterBody");

const letterCard = document.getElementById("letterCard");


/*=========================================================
    GET LETTER ID FROM URL
    e.g. letter.html?id=4
=========================================================*/

const params = new URLSearchParams(window.location.search);

let letterId = parseInt(params.get("id"), 10);

/* FAIL-SAFE: if no valid id is in the URL, fall back to Letter 1
   so the page always shows a letter instead of "not found". */

if (!letterId || letterId < 1 || letterId > 17) {

    letterId = 1;

}


/*=========================================================
    LOAD + RENDER
=========================================================*/

function renderLetter(){

    const data = LETTERS_DATA[letterId];

    if (!letterId || !data){

        letterDate.textContent = "Letter not found";

        letterQuote.textContent = "";

        letterBody.innerHTML = "<p>This letter doesn't exist yet. Head back to the collection.</p>";

        return;

    }

    letterDate.textContent = data.date;

    letterQuote.textContent = data.quote;

    letterBody.innerHTML = data.body

        .map((paragraph) => `<p>${paragraph}</p>`)

        .join("");

    markAsRead(letterId);

}


/*=========================================================
    MARK LETTER AS READ IN LOCALSTORAGE
=========================================================*/

function markAsRead(id){

    const stored = localStorage.getItem("letterProgress");

    const progress = stored ? JSON.parse(stored) : new Array(17).fill(false);

    progress[id - 1] = true;

    localStorage.setItem("letterProgress", JSON.stringify(progress));

}


/*=========================================================
    PREV / NEXT NAVIGATION
=========================================================*/

const prevBtn = document.getElementById("prevLetter");

const nextBtn = document.getElementById("nextLetter");

if (prevBtn) {

    if (letterId > 1) {

        prevBtn.href = "letter.html?id=" + (letterId - 1);

    } else {

        prevBtn.style.display = "none";

    }

}

if (nextBtn) {

    if (letterId < 17) {

        nextBtn.href = "letter.html?id=" + (letterId + 1);

    } else {

        nextBtn.style.display = "none";

    }

}


/*=========================================================
    PAGE TRANSITION
=========================================================*/

window.addEventListener("load", () => {

    document.body.classList.add("page-loaded");

});


/*=========================================================
    FUN — TYPEWRITER EFFECT FOR LETTER BODY
=========================================================*/

function typewriterEffect(element, text, speed = 30) {

    element.textContent = "";

    let index = 0;

    function typeNext() {

        if (index < text.length) {

            element.textContent += text.charAt(index);

            index++;

            setTimeout(typeNext, speed);

        }

    }

    typeNext();

}


/*=========================================================
    FUN — ANIMATE LETTER IN (GENTLE, FAIL-SAFE)
=========================================================*/

function animateLetterContent(data) {

    // Content is ALWAYS visible by default — no opacity:0,
    // so the letter can never appear blank.
    letterDate.style.opacity = "1";

    letterQuote.style.opacity = "1";

    letterBody.style.opacity = "1";

    // Gentle one-time entrance animation — TRANSFORM ONLY.
    // Opacity stays 1 the whole time, so even if a timer is
    // throttled or skipped, the text is never invisible.

    letterCard.classList.add("letter-animating");

    // Subtle stagger for the letter top (date + quote)
    setTimeout(() => {

        letterDate.classList.add("letter-revealed");

    }, 250);

    setTimeout(() => {

        letterQuote.classList.add("letter-revealed");

    }, 450);

    // Body paragraphs slide up one by one — but they are NEVER
    // cleared or hidden; each already contains its full text.
    const paragraphs = letterBody.querySelectorAll("p");

    paragraphs.forEach((p, idx) => {

        setTimeout(() => {

            p.classList.add("letter-revealed");

        }, 650 + idx * 300);

    });

}


/*=========================================================
    OVERRIDE renderLetter WITH FUN ANIMATIONS
=========================================================*/

const originalRender = renderLetter;

renderLetter = function() {

    const data = LETTERS_DATA[letterId];

    if (!letterId || !data) {

        letterDate.textContent = "Letter not found";

        letterQuote.textContent = "";

        letterBody.innerHTML = "<p>This letter doesn't exist yet. Head back to the collection.</p>";

        return;

    }

    letterDate.textContent = data.date;

    letterQuote.textContent = data.quote;

    // LETTER #17 — HAPPY BIRTHDAY WITH COUNTDOWN
    // Content comes from LETTERS_DATA[17].body in letter-data.js —
    // edit it there! A "[[COUNTDOWN]]" marker (if present) is
    // replaced with a live countdown to Aug 17, 2026.
    if (letterId === 17) {

        // Calculate countdown to Aug 17, 2026
        const birthday = new Date("2026-08-17T00:00:00").getTime();
        const now = new Date().getTime();
        const diff = birthday - now;
        const daysLeft = diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0;
        const hoursLeft = diff > 0 ? Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)) : 0;
        const countdownText = diff > 0
            ? `${daysLeft} days & ${hoursLeft} hours to go! 🎂`
            : "It's your birthday! 🎉🎉🎉";

        letterBody.innerHTML = data.body

            .map((paragraph) => {

                if (paragraph === "[[COUNTDOWN]]") {

                    return `<p style="text-align:center;font-size:1.8rem;font-weight:600;color:#b3394a;margin:30px 0;">${countdownText}</p>`;

                }

                return `<p>${paragraph}</p>`;

            })

            .join("");

    } else {

        letterBody.innerHTML = data.body

            .map((paragraph) => `<p>${paragraph}</p>`)

            .join("");

    }

    markAsRead(letterId);

    animateLetterContent(data);

};


/*=========================================================
    INIT
=========================================================*/

renderLetter();
