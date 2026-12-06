const links = document.querySelectorAll("nav a");
links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(link => link.style.color = "#292d32");
        link.style.color = "#52796f";
    });
});
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
    sections.forEach(section => 
        {    if (section.getBoundingClientRect().top < window.innerHeight - 100)  {
        section.style.opacity ="1";
    } 
 });
});
sections.forEach(section => {
    section.style.opacity = '1';
    section.style.transition = "opacity 0.5s ease";
});
window.addEventListener("load", () => {
    document.body.style.opacity = "1";

});
 console.log("Portfolio loaded successfully");