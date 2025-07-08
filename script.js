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

const songs = [
  { name: "song1.mp3", title: "The First Light" },
  { name: "song2.mp3", title: "Rain in the Memory" }
];

let index = 0;

function loadSong(i) {
  audio.src = `music/${songs[i].name}`;
  title.textContent = songs[i].title;
}

function togglePlay() {
    const btn = document.querySelector('button[onclick="togglePlay()"]');
    
    if (audio.paused) {
      audio.play();
      btn.textContent = "⏸️";  // 播放时显示暂停图标
    } else {
      audio.pause();
      btn.textContent = "▶️";  // 暂停时显示播放图标
    }
  }
  

function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
}

function nextSong() {
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
}

loadSong(index);
