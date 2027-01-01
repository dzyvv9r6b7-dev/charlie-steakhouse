
function toggleMenu() {
    const menu = document.getElementById("menu");
    const button = document.getElementById("menuButton");

    if (menu.hidden) {
        menu.hidden = false;
        button.textContent = "ปิดเมนูอาหาร";
    } else {
        menu.hidden = true;
        button.textContent = "ดูเมนูอาหาร";
    }
}
function exploreMenu() {
    const menu = document.getElementById("menu");
    const button = document.getElementById("menuButton");

    menu.hidden = false;
    button.textContent = "ปิดเมนูอาหาร";

    menu.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}