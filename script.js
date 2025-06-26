function toggleMenu() {
    const menu = document.querySelector('.menu-links');
    const icon = document.querySelector('.hamburger-icon');
    menu.classList.toggle('open');
    icon.classList.toggle('open');
}

document.addEventListener("DOMContentLoaded", () => {
    const welcomeBtn = document.getElementById("welcome-btn");
    const welcomePage = document.getElementById("welcomePage");
    const mainContent = document.getElementById("mainContent");
  
    welcomeBtn.addEventListener("click", () => {
      welcomePage.style.display = "none";
      mainContent.style.display = "block";
      document.body.style.overflow = "auto"; // 允许滚动
    });
});

document.getElementById("backToWelcome").addEventListener("click", (e) => {
    e.preventDefault();
    welcomePage.style.display = "flex";
    mainContent.style.display = "none";
});

document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("fade-in");
  });

  