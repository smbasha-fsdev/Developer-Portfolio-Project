
/* ==========================================
   Main JavaScript
   Developer Portfolio Website
   Author : Shaik Mahaboob Basha
   Description : General Website Functionality
========================================== */


/* ==========================================
   Table of Contents

   1. DOM Elements
   2. Sticky Header
   3. Smooth Scrolling
   4. Active Navigation Link
   5. Initialization

========================================== */

/* ==========================================
   DOM Elements
========================================== */

const header = document.querySelector("header");

const navLinks = document.querySelectorAll("nav a");

const sections = document.querySelectorAll("section");

/* ==========================================
   Sticky Header
========================================== */

window.addEventListener("scroll", () => {

    if(header){

        if(window.scrollY > 50){

            header.classList.add("sticky");

        }

        else{

            header.classList.remove("sticky");

        }

    }

});

/* ==========================================
   Smooth Scrolling
========================================== */

navLinks.forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if(targetId && targetId.startsWith("#")){

            event.preventDefault();

            const targetSection = document.querySelector(targetId);

            if(targetSection){

                targetSection.scrollIntoView({

                    behavior:"smooth"

                });

            }

        }

    });

});

/* ==========================================
   Active Navigation Link
========================================== */

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.offsetHeight;

        if(window.scrollY >= sectionTop &&
           window.scrollY < sectionTop + sectionHeight){

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === `#${currentSection}`){

            link.classList.add("active");

        }

    });

});

/* ==========================================
   Initialization
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    if(navLinks.length > 0){

        navLinks[0].classList.add("active");

    }

});
