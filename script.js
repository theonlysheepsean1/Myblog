// script.js
// 页面加载完成后淡入效果
window.addEventListener("load", () => {
  document.body.classList.add("fade-in");
});

// 欢迎页面自动隐藏
const welcomePage = document.getElementById("welcomePage");
const welcomeBtn = document.getElementById("welcome-btn");

if (welcomeBtn) {
  welcomeBtn.addEventListener("click", () => {
    welcomePage.classList.add("hidden");
    setTimeout(() => {
      welcomePage.style.display = "none";
    }, 500); // 等待动画完成
  });
}

// 可选：汉堡菜单（如果使用了移动端导航）
const hamburger = document.querySelector(".hamburger-icon");
const menuLinks = document.querySelector(".menu-links");

if (hamburger && menuLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    menuLinks.classList.toggle("open");
  });
}

// 菜单栏汉堡点击切换
function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
  }
  
  // 页面加载动画（可选）
  window.addEventListener("load", () => {
    const welcomeText = document.querySelector(".section__text");
    welcomeText.classList.add("fade-in");
  });
  