// Show selected section

function showSection(sectionId) {

  let sections = document.querySelectorAll(".content");

  sections.forEach(sec => sec.style.display = "none");

  document.getElementById(sectionId).style.display = "block";

}

// Contact form handler

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  document.getElementById("msg").innerText = "✅ Thank you! Your message has been sent.";

  this.reset();

});

// Show About by default

showSection('about');