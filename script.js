// script.js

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
  