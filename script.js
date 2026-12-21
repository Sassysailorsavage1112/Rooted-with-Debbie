document.addEventListener("DOMContentLoaded", function () {

// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");

menuButton.addEventListener("click", function () {
const isOpen = nav.classList.toggle("open");
menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(function (link) {
link.addEventListener("click", function () {
nav.classList.remove("open");
menuButton.setAttribute("aria-expanded", "false");
});
});


// INTERACTIVE TREE STAGES

const stageCards = document.querySelectorAll(".stage-card");

const stageInfo = [
{
eyebrow: "YOUR JOURNEY BEGINS",
title: "The Seed",
description: "Discover BALANCE and UNIMATE, explore their ingredients, and learn about the products.",
action: "Explore products →",
destination: "#products"
},
{
eyebrow: "NOURISH YOUR POTENTIAL",
title: "The Sprout",
description: "Start creating meal ideas around your preferences, allergies, budget, and food choices.",
action: "Open meal planner →",
destination: "#meal-planner"
},
{
eyebrow: "GROW THROUGH KNOWLEDGE",
title: "The Sapling",
description: "Visit Debbie's Book Club and explore reading themes about wellness, faith, resilience, and growth.",
action: "Visit Book Club →",
destination: "#book"
},
{
eyebrow: "HEAL & THRIVE",
title: "The Young Tree",
description: "Explore trauma-informed resources, mind-body education, spiritual reflection, and ways to find support.",
action: "Explore healing resources →",
destination: "#healing"
},
{
eyebrow: "SHARE YOUR JOURNEY",
title: "The Tree of Life",
description: "Share your wellness story and encourage others. You remain in control of whether your story is considered for publication.",
action: "Share your story →",
destination: "#share-story"
}
];

function selectStage(stageNumber) {
const selectedInfo = stageInfo[stageNumber];

if (!selectedInfo) return;

stageCards.forEach(function (card) {
const selected = Number(card.dataset.stage) === stageNumber;

card.classList.toggle("active", selected);
card.setAttribute("aria-pressed", String(selected));
});

document.querySelector("#stage-eyebrow").textContent =
selectedInfo.eyebrow;

document.querySelector("#stage-title").textContent =
selectedInfo.title;

document.querySelector("#stage-description").textContent =
selectedInfo.description;

const action = document.querySelector("#stage-action");

action.textContent = selectedInfo.action;
action.href = selectedInfo.destination;
}

stageCards.forEach(function (card) {
card.addEventListener("click", function () {
selectStage(Number(card.dataset.stage));
});
});

selectStage(0);


// MEAL PLANNER DEMO

const mealForm = document.querySelector("#meal-form");
const mealResults = document.querySelector("#meal-results");

mealForm.addEventListener("submit", function (event) {
event.preventDefault();

const diet = document.querySelector("#diet").value;
const allergies = document.querySelector("#allergies").value.trim();
const foods = document.querySelector("#foods").value.trim();
const goal = document.querySelector("#goal").value;

const dietLabel = diet.replace("-", " ");

mealResults.innerHTML = `
<h3>Your meal-planning starting point 🌱</h3>
<p><strong>Preference:</strong> ${escapeHTML(dietLabel)}</p>
<p><strong>Goal:</strong> ${escapeHTML(goal)}</p>
<p><strong>Foods you enjoy:</strong> ${escapeHTML(foods || "Not specified")}</p>
<p><strong>Foods to avoid:</strong> ${escapeHTML(allergies || "Not specified")}</p>
<p>Here are some ideas to explore:</p>
<ul>
<li>A colorful bowl with vegetables, a protein source, and a grain or other satisfying base.</li>
<li>A breakfast with fruit and a protein-rich food that fits your preferences.</li>
<li>A simple soup or salad with ingredients you enjoy.</li>
</ul>
<p><strong>Next step:</strong> Check every ingredient against your allergies and dietary needs. A full AI meal assistant can be connected to this interface through a secure backend.</p>
`;
});

function escapeHTML(value) {
return value.replace(/[&<>"']/g, function (character) {
return {
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;",
"'": "&#039;"
}[character];
});
}


// VIDEO FILE SELECTION PREVIEW

const videoInput = document.querySelector("#testimonial-video");
const fileName = document.querySelector("#file-name");

videoInput.addEventListener("change", function () {
const file = videoInput.files[0];

fileName.textContent = file
? "Selected: " + file.name
: "No video selected.";
});


// TESTIMONIAL FORM DEMO

const testimonialForm = document.querySelector("#testimonial-form");

testimonialForm.addEventListener("submit", function (event) {
event.preventDefault();

const status = document.querySelector("#upload-status");
const video = videoInput.files[0];

if (!video) {
status.textContent = "Please choose a video first.";
return;
}

const maximumSize = 100 * 1024 * 1024;

if (video.size > maximumSize) {
status.textContent = "Please choose a video smaller than 100 MB.";
return;
}

status.textContent =
"Your video is selected, but this website does not upload files yet. A secure upload service must be connected before submissions can be received.";

});


// CONTACT FORM

const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", function (event) {
event.preventDefault();

const name = document.querySelector("#name").value.trim();
const email = document.querySelector("#email").value.trim();
const message = document.querySelector("#message").value.trim();

// Replace this with Debbie's real business email.
const debbieEmail = "ADD-DEBBIES-EMAIL-HERE@example.com";

if (debbieEmail.includes("ADD-DEBBIES-EMAIL")) {
document.querySelector("#form-status").textContent =
"Please add Debbie's email address in script.js first.";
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


// COPYRIGHT YEAR

document.querySelector("#year").textContent =
new Date().getFullYear();

});

