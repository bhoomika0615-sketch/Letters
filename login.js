const loginEnvelope = document.getElementById("loginEnvelope");
const letterOverlay = document.getElementById("letterOverlay");
const loginForm = document.getElementById("loginForm");


/*=========================================================
    ENVELOPE CLICK — SHOW LETTER OVERLAY
=========================================================*/

if (loginEnvelope && letterOverlay) {

    loginEnvelope.addEventListener("click", function() {

        loginEnvelope.classList.add("open");

        setTimeout(() => {

            letterOverlay.classList.add("show");

        }, 800);

    });

    loginEnvelope.setAttribute("tabindex", "0");

    loginEnvelope.addEventListener("keypress", function(event) {

        if (event.key === "Enter") {

            loginEnvelope.classList.add("open");

            setTimeout(() => {

                letterOverlay.classList.add("show");

            }, 800);

        }

    });

}


// Check that form exists
if (loginForm) {


    loginForm.addEventListener("submit", function(event){

        event.preventDefault();


        const username =
        document.getElementById("username").value.trim();


        const password =
        document.getElementById("password").value.trim();



        const correctUsername = "abhi";

        const correctPassword = "080226";



        console.log("Login button clicked");
        console.log("Username:", username);
        console.log("Password:", password);



        if(username === correctUsername && password === correctPassword)
        {

            alert("Welcome back ❤️");


            localStorage.setItem(
                "loggedIn",
                "true"
            );

            localStorage.setItem(
                "userName",
                username
            );

            // Clear puzzle flag so it appears again on re-login
            localStorage.removeItem("puzzleSolved");


            console.log("Redirecting to collection.html");


            setTimeout(function(){

                window.location.href = "welcome.html";

            },500);


        }

        else
        {

            alert("Wrong name or password 💌");

        }


    });


}
else {

    console.log("Login form not found");

}