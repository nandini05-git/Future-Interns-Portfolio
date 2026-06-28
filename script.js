// Welcome Message
console.log("Welcome to Nandini's Portfolio");

// Contact Form
document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your message has been received.");
});