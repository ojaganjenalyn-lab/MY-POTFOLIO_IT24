
// Welcome message
console.log("Welcome to My Personal Portfolio!");

// Automatically display the current year in the footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        "© " + new Date().getFullYear() +
        " Jenalyn L. Ojagan | My Personal Portfolio";
}
