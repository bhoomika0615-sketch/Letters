/*=========================================================
    WHISPERS BETWEEN PAGES
    WELCOME.JS
=========================================================*/


/*=========================================================
    ELEMENTS
=========================================================*/

const envelope =
document.getElementById("welcomeEnvelope");


const letter =
document.getElementById("letter");


const skipButton =
document.getElementById("skip");


const greeting =
document.getElementById("greeting");



/*=========================================================
    SETTINGS
=========================================================*/


const LETTER_DELAY = 2200;

const COLLECTION_DELAY = 4500;



/*=========================================================
    PERSONALIZED GREETING
=========================================================*/


const userName = localStorage.getItem("userName") || "Babe";

if (greeting) {
    greeting.textContent = "HEYYO " + userName + " ❤️";
}


/*=========================================================
    START SEQUENCE
=========================================================*/


window.addEventListener("load",()=>{


    startWelcomeSequence();


});




function startWelcomeSequence(){



    // Open envelope animation

    if(envelope){

        setTimeout(()=>{

            envelope.classList.add("open");

        },1200);

    }





    // Show letter

    if(letter){

        setTimeout(()=>{

            letter.classList.add("show");

        },LETTER_DELAY);

    }





    // Automatically continue after animation

    setTimeout(()=>{


        openCollection();


    },COLLECTION_DELAY);



}





/*=========================================================
    OPEN COLLECTION
=========================================================*/


function openCollection(){


    document.body.classList.add("fadeOut");



    setTimeout(()=>{


        window.location.href =
        "collection.html";


    },1200);


}





/*=========================================================
    SKIP BUTTON
=========================================================*/


if(skipButton){


    skipButton.addEventListener("click",()=>{


        openCollection();


    });


}



/*=========================================================
    KEYBOARD SUPPORT
=========================================================*/


document.addEventListener("keydown",(event)=>{


    if(event.key==="Escape"){


        openCollection();


    }


});