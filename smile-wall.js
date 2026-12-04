// Replace each image and its description here. Omit illustration for clinic photos.
const wallPhotos = [
  {
    "src": "assets/smile-wall/frame-1.webp",
    "caption": "My toothbrush grin",
    "alt": "A girl in a yellow striped shirt smiles with her toothbrush.",
    "illustration": true
  },
  {
    "src": "assets/smile-wall/frame-2.webp",
    "caption": "A gold star",
    "alt": "A laughing boy in teal dungarees holds a star sticker.",
    "illustration": true
  },
  {
    "src": "assets/smile-wall/frame-3.webp",
    "caption": "My bunny and me",
    "alt": "A child in round blue glasses hugs a white toy rabbit.",
    "illustration": true
  },
  {
    "src": "assets/smile-wall/frame-4.webp",
    "caption": "Mirror, mirror",
    "alt": "A smiling boy in a coral shirt holds up a hand mirror.",
    "illustration": true
  }
];
const wallSection = document.getElementById('smile-wall');
const wallNav = document.getElementById('wall-link');
const wallFrames = document.getElementById('wall-frames');
const wallViewer = document.getElementById('wall-viewer');
const wallPhoto = wallViewer.querySelector('.wall-photo');
const wallPrev = document.getElementById('wall-prev');
const wallNext = document.getElementById('wall-next');
let wallIndex = 0;

function displayWallPhoto(index) {
  wallIndex = (index + wallPhotos.length) % wallPhotos.length;
  const {src, alt, caption, illustration} = wallPhotos[wallIndex];
  document.getElementById("wall-caption").textContent = illustration ? caption + " · Illustration" : caption;
  wallPhoto.src = src;
  wallPhoto.alt = alt;
  document.getElementById('wall-count').textContent = (wallIndex + 1) + ' of ' + wallPhotos.length;
}

wallPhotos.forEach(({src, alt, caption}, index) => {
  const frame = document.createElement('button');
  frame.className = 'wall-frame';
  frame.type = 'button';
  frame.setAttribute('aria-label', 'Open picture ' + (index + 1) + ': ' + alt);
  frame.setAttribute('aria-haspopup', 'dialog');
  const photo = document.createElement('img');
  photo.src = src;
  photo.alt = alt;
  photo.loading = 'lazy';
  const label = document.createElement("span");
  label.className = "wall-label";
  label.textContent = caption;
  frame.append(photo, label);
  frame.addEventListener('click', () => {
    displayWallPhoto(index);
    wallViewer.showModal();
  });
  wallFrames.append(frame);
});

wallPrev.addEventListener('click', () => displayWallPhoto(wallIndex - 1));
wallNext.addEventListener('click', () => displayWallPhoto(wallIndex + 1));
wallViewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    displayWallPhoto(wallIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
if (wallPhotos.length) {
  wallPrev.hidden = wallNext.hidden = wallPhotos.length < 2;
  wallSection.hidden = wallNav.hidden = false;
}

if (wallPhotos.some(photo => photo.illustration)) {
  document.getElementById("wall-intro").textContent = wallPhotos.every(photo => photo.illustration)
    ? "A gallery of illustrated smiles. Tap a frame to take a closer look."
    : "Photos and illustrations from our Smile Wall. Tap a frame to take a closer look.";
}
