
/* ==========================================
   Theme JavaScript
   Developer Portfolio Website
   Author : Shaik Mahaboob Basha
   Description : Theme Toggle Functionality
========================================== */


/* ==========================================
   Table of Contents

   1. DOM Elements
   2. Load Saved Theme
   3. Toggle Theme
   4. Update Theme Icon
   5. Initialization

========================================== */


/* ==========================================
   DOM Elements
========================================== */

const themeToggle = document.querySelector(".theme-toggle");

const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;


/* ==========================================
   Update Theme Icon
========================================== */

function updateThemeIcon(){

    if(themeIcon){

        if(document.body.classList.contains("dark-theme")){

            themeIcon.classList.remove("fa-moon");

            themeIcon.classList.add("fa-sun");

        }

        else{

            themeIcon.classList.remove("fa-sun");

            themeIcon.classList.add("fa-moon");

        }

    }

}


/* ==========================================
   Load Saved Theme
========================================== */

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark-theme");

}

else{

    document.body.classList.remove("dark-theme");

}

updateThemeIcon();


/* ==========================================
   Toggle Theme
========================================== */

if(themeToggle){

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-theme");

        const isDarkTheme = document.body.classList.contains("dark-theme");

        updateThemeIcon();

        if(isDarkTheme){

            localStorage.setItem("theme","dark");

        }

        else{

            localStorage.setItem("theme","light");

        }

    });

}


/* ==========================================
   Initialization
========================================== */

/* No additional initialization required */
