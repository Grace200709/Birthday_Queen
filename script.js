const music = document.getElementById("bgMusic");

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

function openSite() {
  showScreen("galleryScreen");
  music.play();
}

function goWish() {
  showScreen("wishScreen");
}

function goMessage() {
  showScreen("messageScreen");
}

function goVideo() {
  showScreen("videoScreen");
}
