const photos = [
  "assets/photo-1.jpg",
  "assets/photo-2.jpg",
  "assets/photo-3.jpg",
  "assets/photo-4.jpg",
  "assets/photo-5.jpg",
  "assets/photo-6.jpg"
];

const quotes = [
  "Abu jaan, aap ki mohabbat aaj bhi mere dil mein roshan hai.",
  "Aap ki duaaein aur naseeha meri zindagi ka noor hain.",
  "Walid ki muskurahat ghar ka sukoon hoti hai.",
  "Aap ki yaad har khushi mein hamare saath chalti hai.",
  "Aap ka sabr aur pyar meri sab se badi daulat hai.",
  "Aap ki mohabbat bhari rehnumai kabhi khatam nahi hoti."
];

const photo = document.querySelector("#tributePhoto");
const quote = document.querySelector("#tributeQuote");
const photoCount = document.querySelector("#photoCount");
const gate = document.querySelector("#gate");
const audio = document.querySelector("#tributeAudio");
const audioToggle = document.querySelector("#audioToggle");
const audioLabel = document.querySelector("#audioLabel");

let photoIndex = 0;

quote.textContent = quotes[0];
photoCount.textContent = "01 / 06";

requestAnimationFrame(() => {
  window.setTimeout(() => gate.classList.add("is-open"), 500);
  window.setTimeout(() => {
    gate.hidden = true;
  }, 4200);
});

function showNextPhoto() {
  photoIndex = (photoIndex + 1) % photos.length;
  photo.classList.add("is-changing");
  quote.classList.add("is-changing");

  window.setTimeout(() => {
    photo.src = photos[photoIndex];
    quote.textContent = quotes[photoIndex];
    photoCount.textContent = `${String(photoIndex + 1).padStart(2, "0")} / 06`;

    photo.classList.remove("is-changing");
    quote.classList.remove("is-changing");
  }, 500);
}

window.setInterval(showNextPhoto, 8000);

audioToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      audioLabel.textContent = "Pause tribute";
      audioToggle.setAttribute("aria-label", "Pause remembrance song");
    } catch (_error) {
      audioLabel.textContent = "Tap to play";
    }
  } else {
    audio.pause();
    audioLabel.textContent = "Play tribute";
    audioToggle.setAttribute("aria-label", "Play remembrance song");
  }
});
