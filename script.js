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

  //music
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const playBtn = document.querySelector('button[onclick="togglePlay()"]');

const songs = [
  { name: "1.mp3", title: "晴天" },
  { name: "2.mp3", title: "大笨钟" }
];

let index = 0;

// 初始化加载歌曲
function loadSong(i) {
    audio.src = `audio/${songs[i].name}`;
    title.textContent = songs[i].title;
    playBtn.textContent = "▶️"; // 每次切歌后重置图标
  }
  
  // 播放 / 暂停
  function togglePlay() {
    if (audio.paused) {
      audio.play();
      playBtn.textContent = "⏸️";
    } else {
      audio.pause();
      playBtn.textContent = "▶️";
    }
  }
  
  // 上一首
  function prevSong() {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    audio.play();
    playBtn.textContent = "⏸️"; // 播放状态
  }
  
  // 下一首
  function nextSong() {
    index = (index + 1) % songs.length;
    loadSong(index);
    audio.play();
    playBtn.textContent = "⏸️"; // 播放状态
  }
  
  // 当播放结束时，图标切回 ▶️
  audio.addEventListener("ended", () => {
    playBtn.textContent = "▶️";
  });
  
  loadSong(index); // 页面加载时调用
  
  