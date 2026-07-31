/*=========================================================
    WHISPERS BETWEEN PAGES
    COLLECTION.JS
=========================================================*/


/*=========================================================
    LOGIN PROTECTION
=========================================================*/

if (localStorage.getItem("loggedIn") !== "true") {

    window.location.href = "index.html";

}


/*=========================================================
    ELEMENTS
=========================================================*/

const letterCards = document.querySelectorAll(".letter-card[data-letter]");

const secretLetter = document.getElementById("secretLetter");

const unlockMessage = document.getElementById("unlockMessage");

const TOTAL_LETTERS = 17;

const progressCount = document.getElementById("progressCount");



/*=========================================================
    LOAD PROGRESS
=========================================================*/

function getProgress(){

    const stored = localStorage.getItem("letterProgress");


    if(!stored){

        const freshProgress = new Array(TOTAL_LETTERS).fill(false);

        localStorage.setItem(
            "letterProgress",
            JSON.stringify(freshProgress)
        );

        return freshProgress;

    }


    return JSON.parse(stored);

}



/*=========================================================
    RENDER COLLECTION
=========================================================*/

function renderCollection(){

    const progress = getProgress();


    letterCards.forEach((card,index)=>{


        const isRead = progress[index] === true;


        card.classList.toggle(
            "read",
            isRead
        );


        if(isRead){

            if(index % 2 === 0){

                card.classList.add("ribbon");

            }
            else{

                card.classList.add("flower");

            }

        }


    });


    updateSecretLetter(progress);

}



/*=========================================================
    PROGRESS COUNTER
=========================================================*/

function updateProgressCounter(progress){

    const readCount = progress.filter(Boolean).length;

    if (progressCount) {

        progressCount.textContent = readCount + " of " + TOTAL_LETTERS + " letters read";

    }

}


/*=========================================================
    SECRET LETTER
=========================================================*/

function updateSecretLetter(progress){


    const allRead = progress.every(
        item => item === true
    );


    if(secretLetter){

        secretLetter.classList.toggle(
            "unlocked",
            allRead
        );

    }


    if(unlockMessage){

        unlockMessage.classList.toggle(
            "show",
            allRead
        );

    }

    updateProgressCounter(progress);

}



/*=========================================================
    OPEN LETTER
=========================================================*/

function openLetter(letterNumber){

    window.location.href =
    "letter.html?id=" + letterNumber;

}



/*=========================================================
    PUZZLE — 3 QUESTIONS TO UNLOCK SECRET
=========================================================*/

const PUZZLE_QUESTIONS = [

    {
        q: "What's my fav song?",
        options: ["Doroon Doroon", "Love Story", "Dress", "Khwab"],
        answer: 1 // "Love Story"
    },

    {
        q: "My fav color?",
        options: ["Pink", "Butter Yellow", "Crimson", "Black"],
        answer: 2 // "Crimson"
    },

    {
        q: "My fav hobby?",
        options: ["Reading", "Poetry", "Coding", "Shopping"],
        answer: 0 // "Reading"
    }

];

let puzzleStep = 0;
let puzzleCorrect = true;


/*=========================================================
    OPEN SECRET LETTER
=========================================================*/

function openSecretLetter(){


    if(
        !secretLetter.classList.contains("unlocked")
    ){

        secretLetter.classList.add(
            "locked-shake"
        );


        setTimeout(()=>{

            secretLetter.classList.remove(
                "locked-shake"
            );

        },500);


        return;

    }


    // If already passed puzzle, go straight
    if (localStorage.getItem("puzzleSolved") === "true") {
        window.location.href = "secret.html";
        return;
    }

    // Show puzzle overlay
    showPuzzle();

}


/*=========================================================
    SHOW PUZZLE OVERLAY
=========================================================*/

function showPuzzle() {

    const overlay = document.getElementById("puzzleOverlay");

    const container = document.getElementById("puzzleContainer");

    if (!overlay || !container) return;

    puzzleStep = 0;
    puzzleCorrect = true;

    overlay.classList.add("show");
    renderPuzzleStep();

}


/*=========================================================
    RENDER PUZZLE STEP
=========================================================*/

function renderPuzzleStep() {

    const container = document.getElementById("puzzleContainer");

    if (!container) return;

    if (puzzleStep >= PUZZLE_QUESTIONS.length) {

        // All answered correctly!
        localStorage.setItem("puzzleSolved", "true");
        container.innerHTML = `

            <div class="puzzle-complete">

                <h2>You remembered everything 🥹❤️</h2>

                <p>The secret letter is yours.</p>

                <button class="puzzle-btn" id="puzzleContinueBtn">

                    Open the letter →

                </button>

            </div>

        `;

        document.getElementById("puzzleContinueBtn").addEventListener("click", function() {

            document.getElementById("puzzleOverlay").classList.remove("show");

            window.location.href = "secret.html";

        });

        return;

    }

    const question = PUZZLE_QUESTIONS[puzzleStep];

    let optionsHtml = question.options.map((opt, idx) => `

        <button class="puzzle-option" data-index="${idx}">

            ${opt}

        </button>

    `).join("");

    container.innerHTML = `

        <div class="puzzle-step">

            <div class="puzzle-header">

                <span class="puzzle-step-num">Question ${puzzleStep + 1} of ${PUZZLE_QUESTIONS.length}</span>

                <div class="puzzle-dots">

                    ${PUZZLE_QUESTIONS.map((_, i) => 
                        `<span class="puzzle-dot ${i < puzzleStep ? 'done' : ''} ${i === puzzleStep ? 'active' : ''}"></span>`
                    ).join("")}

                </div>

            </div>

            <p class="puzzle-question">${question.q}</p>

            <div class="puzzle-options">

                ${optionsHtml}

            </div>

        </div>

    `;

    // Add click handlers
    document.querySelectorAll(".puzzle-option").forEach((btn) => {

        btn.addEventListener("click", function() {

            const idx = parseInt(this.dataset.index);

            if (idx === question.answer) {

                // Correct!
                this.classList.add("correct");
                puzzleStep++;

                setTimeout(() => {
                    renderPuzzleStep();
                }, 600);

            } else {

                // Wrong!
                this.classList.add("wrong");
                puzzleCorrect = false;

                setTimeout(() => {

                    // Reset all and restart from step 1
                    puzzleStep = 0;
                    puzzleCorrect = true;
                    renderPuzzleStep();

                }, 1000);

            }

        });

    });

}



/*=========================================================
    CLICK EVENTS
=========================================================*/


letterCards.forEach((card)=>{


    card.addEventListener(
        "click",
        ()=>{

            const number =
            card.dataset.letter;


            openLetter(number);

        }
    );



    card.setAttribute(
        "tabindex",
        "0"
    );



    card.addEventListener(
        "keypress",
        (event)=>{


            if(event.key==="Enter"){


                const number =
                card.dataset.letter;


                openLetter(number);


            }


        }
    );


});



if(secretLetter){


    secretLetter.addEventListener(
        "click",
        openSecretLetter
    );


    secretLetter.setAttribute(
        "tabindex",
        "0"
    );


    secretLetter.addEventListener(
        "keypress",
        (event)=>{


            if(event.key==="Enter"){

                openSecretLetter();

            }

        }
    );

}



/*=========================================================
    FUN — CONFETTI BURST (HEARTS)
=========================================================*/

function burstConfetti(count = 30) {

    const container = document.createElement("div");

    container.className = "confetti-container";

    document.body.appendChild(container);

    const symbols = ["❤️","🌸","✨","💖","🌹","💕"];

    for (let i = 0; i < count; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece heart";

        piece.textContent = symbols[i % symbols.length];

        piece.style.left = Math.random() * 100 + "%";

        piece.style.animationDelay = (Math.random() * 1.5) + "s";

        piece.style.fontSize = (14 + Math.random() * 16) + "px";

        container.appendChild(piece);

    }

    setTimeout(() => {

        container.remove();

    }, 5000);

}


/*=========================================================
    FUN — FLOATING HEART ON ENVELOPE HOVER
=========================================================*/

letterCards.forEach((card) => {

    card.addEventListener("mouseenter", (e) => {

        const heart = document.createElement("div");

        heart.className = "heart-particle";

        heart.textContent = "❤️";

        heart.style.left = (e.clientX - 10) + "px";

        heart.style.top = (e.clientY - 10) + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 4500);

    });

});


/*=========================================================
    FUN — MILESTONE SURPRISE
=========================================================*/

const MILESTONES = {

    5: { icon: "🌿", title: "A Quarter of the Way", msg: "Five letters in, and my heart keeps finding new ways to say the same thing." },

    10: { icon: "🌸", title: "Halfway There", msg: "Ten letters. You've read more of my heart than most people ever will." },

    17: { icon: "🎉", title: "You Did It!", msg: "All seventeen. Every word. Every page. This is what being known feels like." }

};

function checkMilestone(progress) {

    const readCount = progress.filter(Boolean).length;

    const milestoneData = MILESTONES[readCount];

    if (milestoneData && !localStorage.getItem("milestone_" + readCount)) {

        localStorage.setItem("milestone_" + readCount, "true");

        showMilestone(milestoneData);

        burstConfetti(40);

    }

}

function showMilestone(data) {

    const existing = document.querySelector(".milestone-popup");

    if (existing) existing.remove();

    const popup = document.createElement("div");

    popup.className = "milestone-popup show";

    popup.innerHTML = `

        <div class="milestone-card">

            <span class="milestone-icon">${data.icon}</span>

            <h2>${data.title}</h2>

            <p>${data.msg}</p>

            <button class="milestone-close">Continue reading ❤️</button>

        </div>

    `;

    document.body.appendChild(popup);

    popup.querySelector(".milestone-close").addEventListener("click", () => {

        popup.classList.remove("show");

        setTimeout(() => popup.remove(), 600);

    });

}


/*=========================================================
    FUN — OVERRIDE updateSecretLetter FOR MILESTONES
=========================================================*/

const origUpdateSecret = updateSecretLetter;

updateSecretLetter = function(progress) {

    origUpdateSecret(progress);

    checkMilestone(progress);

};


/*=========================================================
    START
=========================================================*/

renderCollection();

// Auto-burst if all 17 already read (returns to collection)
const initialProgress = getProgress();

const allRead = initialProgress.every(Boolean);

if (allRead) {

    setTimeout(() => burstConfetti(35), 800);

}
