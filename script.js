function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}


document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("fade-in");
  });

//music
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const playBtn = document.querySelector('button[onclick="togglePlay()"]');

const songs = [
  { name: "2.mp3", title: "Rain in the Memory" },
  { name: "1.mp3", title: "Moonlight Spark" }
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
