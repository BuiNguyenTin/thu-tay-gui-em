const track = document.querySelector('.sound audio');
const toggle = document.createElement('button');
toggle.type = 'button';
toggle.className = 'sound-toggle';
track.volume = 0.55;

function showPlaybackState() {
  toggle.textContent = track.paused ? '♫ Bật nhạc' : 'Ⅱ Tạm dừng nhạc';
}

function showPlayer() {
  toggle.hidden = true;
  track.controls = true;
}

toggle.addEventListener('click', async () => {
  if (!track.paused) {
    track.pause();
    return;
  }
  try {
    await track.play();
  } catch {
    showPlayer();
  }
});
track.addEventListener('play', showPlaybackState);
track.addEventListener('pause', showPlaybackState);
track.addEventListener('error', showPlayer);
showPlaybackState();
track.after(toggle);
track.controls = false;
