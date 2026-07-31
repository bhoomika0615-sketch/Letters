const envelope = document.getElementById("mainEnvelope");
const fade = document.getElementById("fade");


/*=========================================================
    FIRST VISIT SETUP
=========================================================*/

if (!localStorage.getItem("letterProgress")) {

    const progress = [];

    for (let i = 0; i < 17; i++) {

        progress.push(false);

    }

    localStorage.setItem(
        "letterProgress",
        JSON.stringify(progress)
    );

}


/*=========================================================
    SOUND SETTINGS
=========================================================*/

if (!localStorage.getItem("soundEnabled")) {

    localStorage.setItem("soundEnabled", "true");

}


/*=========================================================
    ENVELOPE CLICK
=========================================================*/

envelope.addEventListener("click", openEnvelope);


/*=========================================================
    OPEN ENVELOPE
=========================================================*/

function openEnvelope() {

    envelope.classList.add("open");


    if (fade) {

        fade.style.opacity = "1";

        fade.style.pointerEvents = "all";

    }


    setTimeout(() => {

        window.location.href = "login.html";

    }, 1200);

}


/*=========================================================
    IMAGE DRAG DISABLE
=========================================================*/

envelope.addEventListener("dragstart", function(e){

    e.preventDefault();

});


/*=========================================================
    PAGE FADE IN
=========================================================*/

window.addEventListener("load", () => {

    if (fade) {

        fade.style.opacity = "0";

    }

});


/*=========================================================
    KEYBOARD SUPPORT
=========================================================*/

document.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        openEnvelope();

    }

});


/*=========================================================
    ACCESSIBILITY
=========================================================*/

envelope.setAttribute("tabindex","0");


envelope.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        openEnvelope();

    }

});


/*=========================================================
    COUNTDOWN TO AUGUST 17, 2026
=========================================================*/

(function startCountdown() {

    const birthday = new Date("2026-08-17T00:00:00").getTime();

    function updateCountdown() {

        const now = new Date().getTime();

        const diff = birthday - now;

        if (diff <= 0) {

            document.getElementById("countDays").textContent = "00";

            document.getElementById("countHours").textContent = "00";

            document.getElementById("countMinutes").textContent = "00";

            document.getElementById("countSeconds").textContent = "00";

            return;

        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("countDays").textContent = String(days).padStart(2, "0");

        document.getElementById("countHours").textContent = String(hours).padStart(2, "0");

        document.getElementById("countMinutes").textContent = String(minutes).padStart(2, "0");

        document.getElementById("countSeconds").textContent = String(seconds).padStart(2, "0");

    }

    updateCountdown();

    setInterval(updateCountdown, 1000);

})();
