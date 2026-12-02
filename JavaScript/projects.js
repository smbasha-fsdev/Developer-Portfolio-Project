
/* ==========================================
   Projects JavaScript
   Developer Portfolio Website
   Author : Shaik Mahaboob Basha
   Description : Project Card Interactions
========================================== */


/* ==========================================
   Table of Contents

   1. DOM Elements
   2. Project Link Animation
   3. Initialization

========================================== */


/* ==========================================
   DOM Elements
========================================== */

const projectButtons = document.querySelectorAll(".project-buttons a");


/* ==========================================
   Project Link Animation
========================================== */

projectButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.blur();

    });

});


/* ==========================================
   Initialization
========================================== */

/* No additional initialization required */
