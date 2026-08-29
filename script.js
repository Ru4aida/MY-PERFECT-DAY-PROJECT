/* =====================================
   CYBER HERO JAVASCRIPT
   ===================================== */


/* =========================
   MOVE BETWEEN MISSIONS
   ========================= */

function goTo(sectionId) {

    document
        .getElementById(sectionId)
        .scrollIntoView({
            behavior: "smooth"
        });

}



/* =========================
   MISSION 1
   SPOT THE PHISH
   ========================= */

function choosePhish(number) {

    let feedback =
        document.getElementById("feedback1");


    /*
       MESSAGE 2 IS THE PHISH.

       YOUR TEAM:
       Change this answer when you
       create your own messages.
    */

    if (number === 2) {

        feedback.innerText =
            "✓ Correct! You spotted the phishing message.";

        feedback.style.color =
            "#4ade80";


        document
            .getElementById("next1")
            .classList
            .remove("hidden");


    } else {

        feedback.innerText =
            "✗ Not this one. Look carefully for suspicious clues.";

        feedback.style.color =
            "#fb7185";

    }

}



/* =========================
   MISSION 2
   PASSWORD
   ========================= */

function checkPassword() {

    let password =
        document
        .getElementById("password")
        .value;


    let feedback =
        document
        .getElementById("feedback2");


    /*
       CURRENT RULES:

       8+ characters
       At least one number
       At least one capital letter

       YOUR TEAM:
       You can add another rule here.
    */

    let hasLength =
        password.length >= 8;


    let hasNumber =
        /[0-9]/.test(password);


    let hasCapital =
        /[A-Z]/.test(password);


    if (
        hasLength &&
        hasNumber &&
        hasCapital
    ) {

        feedback.innerText =
            "✓ Great! Your example follows the rules.";

        feedback.style.color =
            "#4ade80";


        document
            .getElementById("next2")
            .classList
            .remove("hidden");


    } else {

        feedback.innerText =
            "✗ Try again: use 8+ characters, a number and a capital letter.";

        feedback.style.color =
            "#fb7185";

    }

}



/* =========================
   MISSION 3
   DESKTOP ANOMALY
   ========================= */

function desktopChoice(correct) {

    let feedback =
        document
        .getElementById("feedback3");


    if (correct) {

        feedback.innerText =
            "✓ Correct! You found the unusual application.";

        feedback.style.color =
            "#4ade80";


        document
            .getElementById("finish")
            .classList
            .remove("hidden");


    } else {

        feedback.innerText =
            "✗ Not that one. Look for the application that doesn't belong.";

        feedback.style.color =
            "#fb7185";

    }

}