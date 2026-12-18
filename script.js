document.addEventListener("DOMContentLoaded", function () {

// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");

menuButton.addEventListener("click", function () {
nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(function (link) {
link.addEventListener("click", function () {
nav.classList.remove("open");
});
});


// INTERACTIVE TREE OF LIFE

const tree = document.querySelector("#tree");
const buttons = document.querySelectorAll("[data-stage]");
const caption = document.querySelector("#stage-caption");

const captions = [
"A small seed holds the possibility of new growth. 🌰",
"A tiny sprout reaches toward the light. 🌱",
"A sapling begins establishing its roots.",
"A young tree grows stronger and reaches outward.",
"A flourishing Tree of Life, filled with healthy leaves and fruit! 🌳🍎"
];

function growTree(stage) {

tree.classList.remove(
"stage-0",
"stage-1",
"stage-2",
"stage-3",
"stage-4"
);

tree.classList.add("stage-" + stage);

caption.textContent = captions[stage];

buttons.forEach(function (button) {

const selected =
Number(button.dataset.stage) === stage;

button.classList.toggle("active", selected);

button.setAttribute(
"aria-pressed",
String(selected)
);

});

// Draw the roots and trunk as the tree grows.

if (stage >= 2) {

document.querySelectorAll(
".roots path, .trunk path"
).forEach(function (path) {

path.style.strokeDashoffset = "0";

});

}

}


// CLICKABLE GROWTH STAGES

buttons.forEach(function (button) {

button.addEventListener("click", function () {

const stage = Number(button.dataset.stage);

growTree(stage);

});

});


// AUTOMATIC GROWTH: SEED TO FULL TREE

growTree(0);

let currentStage = 0;

const reducedMotion = window.matchMedia(
"(prefers-reduced-motion: reduce)"
).matches;

if (!reducedMotion) {

const growth = setInterval(function () {

currentStage++;

growTree(currentStage);

if (currentStage >= 4) {

clearInterval(growth);

}

}, 1500);

}


// CONTACT FORM

const form = document.querySelector("#contact-form");

form.addEventListener("submit", function (event) {

event.preventDefault();

const name = document.querySelector("#name").value;
const email = document.querySelector("#email").value;
const message = document.querySelector("#message").value;

// CHANGE THIS TO DEBBIE'S ACTUAL BUSINESS EMAIL.

const debbieEmail = "ADD-DEBBIES-EMAIL-HERE@example.com";

if (debbieEmail.includes("ADD-DEBBIES-EMAIL")) {

document.querySelector("#form-status").textContent =
"Please configure Debbie's email address in script.js.";

return;

}

const subject = encodeURIComponent(
"Website inquiry from " + name
);

const body = encodeURIComponent(
"Name: " + name +
"\nEmail: " + email +
"\n\nMessage: " + message
);

window.location.href =
"mailto:" + debbieEmail +
"?subject=" + subject +
"&body=" + body;

});


// AUTOMATIC COPYRIGHT YEAR

document.querySelector("#year").textContent =
new Date().getFullYear();

});

