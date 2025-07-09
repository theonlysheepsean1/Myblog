function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}


document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("fade-in");
  });

/*****music*****/
const songs = [
  { name: "1.mp3", title: "晴天", pic:"assets/musicback1.webp" },
  { name: "2.mp3", title: "大笨钟", pic:"assets/musicback1.webp" }
];

let index = 0;

// 初始化加载歌曲
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("playBtn");
const nextBtn = document.getElementById("nextBtn");

// 加载歌曲信息
function loadSong(i) {
  const song = songs[i];
  audio.src = `audio/${song.name}`;
  title.textContent = song.title;
  cover.src = song.pic;
  playBtn.textContent = "▶️"; // 切歌后重置播放按钮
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
