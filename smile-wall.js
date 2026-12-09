// Replace each image and its description here. Omit illustration for clinic photos.
const wallPhotos = [
  {
    "src": "assets/clinic/kids-reception.webp",
    "caption": "Where you check in",
    "alt": "The reception desk beneath the Little Smiles sign"
  },
  {
    "src": "assets/clinic/kids-mural.webp",
    "caption": "Our forest mural",
    "alt": "The painted forest and pink tree at the entrance to Little Smiles"
  },
  {
    "src": "assets/clinic/kids-chair.webp",
    "caption": "Your dental chair",
    "alt": "A bright green dental chair against an ocean mural at Little Smiles"
  },
  {
    "src": "assets/clinic/kirtiraj-little-smiles.jpg",
    "caption": "Dr. Kirtiraj at Little Smiles",
    "alt": "Dr. Kirtiraj Kate standing beside the colourful dental chair in the children’s wing"
  },
  {
    "src": "assets/clinic/space-room.webp",
    "caption": "The space room",
    "alt": "A dental chair beneath the space-themed ceiling at Little Smiles"
  },
  {
    "src": "assets/clinic/team.webp",
    "caption": "Meet the clinic team",
    "alt": "The full dental team together at Dr. Kate’s Dental Care and Implant Centre"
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
