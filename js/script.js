const menuBurger = document.querySelector("#js-menu-burger");

menuBurger.addEventListener("click", () => {
    const nav = document.querySelector("#js-nav");
    nav.classList.toggle("active");
    });