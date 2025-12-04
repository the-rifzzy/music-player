const songs = [
  { title: "Seoul City", artist: "JENNIE", src: "song1.mp3", cover: "cover1.jpg" },
  { title: "Gabreila", artist: "KATSEYE", src: "song2.mp3", cover: "cover2.jpg" },
  { title: "7 Rings", artist: "Ariana Grande", src: "song3.mp3", cover: "cover3.jpg" },
];

let currentSongIndex = 0;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");

function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  audio.src = song.src;
}

function playSong() {
  audio.play();
  playBtn.textContent = "❚❚";
}

function pauseSong() {
  audio.pause();
  playBtn.textContent = "►";
}

playBtn.addEventListener("click", () => {
  if(audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

prevBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
  playSong();
});

nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
  playSong();
});

audio.addEventListener("timeupdate", () => {
  const progressPercent = (audio.currentTime / audio.duration) * 100;
  progress.value = progressPercent || 0;

  let minutes = Math.floor(audio.currentTime / 60);
  let seconds = Math.floor(audio.currentTime % 60);
  if(seconds < 10) seconds = "0" + seconds;
  currentTimeEl.textContent = `${minutes}:${seconds}`;

  let durMinutes = Math.floor(audio.duration / 60);
  let durSeconds = Math.floor(audio.duration % 60);
  if(durSeconds < 10) durSeconds = "0" + durSeconds;
  if(audio.duration) durationEl.textContent = `${durMinutes}:${durSeconds}`;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

// Autoplay next song when current ends
audio.addEventListener("ended", () => {
  nextBtn.click();
});

// Initial load
loadSong(currentSongIndex);
