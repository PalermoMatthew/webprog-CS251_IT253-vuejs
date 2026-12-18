let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
    const header = document.querySelector(".grid-header");
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        header.classList.add("hide");
    } else {
        header.classList.remove("hide");
    }

    lastScrollY = currentScrollY;
});

const header = document.querySelector(".grid-header");

header.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        header.classList.add("hide");
    });
});
