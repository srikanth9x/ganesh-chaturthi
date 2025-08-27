const songBtn = document.querySelector(".song-btn");
const song = document.querySelector(".song");

songBtn.addEventListener("click", () => {
  if(song.paused) {
    song.play();
    songBtn.textContent = "Pause Ganesh's Song";
  } else {
    song.pause();
    songBtn.textContent = "Play Ganesh's Song";
  }
});