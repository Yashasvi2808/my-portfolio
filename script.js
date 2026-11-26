
console.log("Welcome to Yashasvi's Portfolio!");

// Navbar click effect
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        console.log("You clicked: " + link.textContent);
    });
});

// Welcome message
window.addEventListener("load", function() {
    console.log("Portfolio website loaded successfully!");
});
