function toggleMenu() { //汉堡包nav
    const menu = document.querySelector('.menu-links');
    const icon = document.querySelector('.hamburger-icon');
    menu.classList.toggle('open');
    icon.classList.toggle('open');
}


document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("fade-in");
  });

  