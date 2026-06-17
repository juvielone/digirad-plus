// ─── HAMBURGER NAV ───
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', function () {
    navMenu.classList.toggle('open');
  });
}

// ─── NOW PLAYING (dynamic show based on current time) ───
const schedule = [
  { start: 0,  end: 5,  name: 'The Early Shift' },
  { start: 5,  end: 7,  name: 'Sunrise Show' },
  { start: 7,  end: 10, name: 'Breakfast Show' },
  { start: 10, end: 12, name: 'Coffee Club' },
  { start: 12, end: 15, name: 'Midday Music' },
  { start: 15, end: 18, name: 'Drive By Show' },
  { start: 18, end: 19, name: 'News Hour' },
  { start: 19, end: 20, name: 'Sports Hour' },
  { start: 20, end: 22, name: 'The Wind Down' },
  { start: 22, end: 24, name: 'Night Sounds' }
];

function getCurrentShow() {
  const now = new Date();
  const hour = now.getHours();
  for (let i = 0; i < schedule.length; i++) {
    if (hour >= schedule[i].start && hour < schedule[i].end) {
      return schedule[i].name;
    }
  }
  return 'Night Sounds';
}

function updateNowPlaying() {
  const showName = getCurrentShow();
  const elements = document.querySelectorAll('#current-show-home');
  elements.forEach(function (el) {
    el.textContent = showName;
  });

  const sidebarShow = document.getElementById('sidebar-show');
  if (sidebarShow) {
    sidebarShow.textContent = showName;
  }

  // Highlight current row in schedule table
  const rows = document.querySelectorAll('#schedule-table tbody tr');
  rows.forEach(function (row) {
    row.classList.remove('current-show');
    const start = parseInt(row.getAttribute('data-start'));
    const end = parseInt(row.getAttribute('data-end'));
    const hour = new Date().getHours();
    if (hour >= start && hour < end) {
      row.classList.add('current-show');
    }
  });
}

updateNowPlaying();
setInterval(updateNowPlaying, 60000);

// ─── AJAX AUDIO PLAYER ───
function loadPlaylist() {
  const playlistEl = document.getElementById('playlist');
  if (!playlistEl) return;

  const xhr = new XMLHttpRequest();
  xhr.open('GET', 'playlist.xml', true);
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      const xml = xhr.responseXML;
      const tracks = xml.getElementsByTagName('track');
      playlistEl.innerHTML = '';

      for (let i = 0; i < tracks.length; i++) {
        const title = tracks[i].getElementsByTagName('title')[0].textContent;
        const artist = tracks[i].getElementsByTagName('artist')[0].textContent;
        const duration = tracks[i].getElementsByTagName('duration')[0].textContent;
        const audioSrc = tracks[i].getElementsByTagName('audiofile')[0].getAttribute('src');
        const thumbSrc = tracks[i].getElementsByTagName('thumbnail')[0].getAttribute('src');
        const thumbAlt = tracks[i].getElementsByTagName('thumbnail')[0].getAttribute('alt');
        const genre = tracks[i].getElementsByTagName('genre')[0].textContent;

        const li = document.createElement('li');
        li.setAttribute('data-src', audioSrc);
        li.setAttribute('data-title', title);
        li.setAttribute('data-artist', artist);
        li.setAttribute('data-thumb', thumbSrc);
        li.setAttribute('data-genre', genre);

        li.innerHTML =
          '<img src="' + thumbSrc + '" alt="' + thumbAlt + '">' +
          '<div>' +
            '<div class="pl-title">' + title + '</div>' +
            '<div class="pl-artist">' + artist + '</div>' +
          '</div>' +
          '<span class="pl-duration">' + duration + '</span>';

        li.addEventListener('click', function () {
          playTrack(this);
        });

        playlistEl.appendChild(li);
      }

      // Auto load first track info without playing
      if (tracks.length > 0) {
        const firstLi = playlistEl.querySelector('li');
        if (firstLi) {
          updatePlayerUI(firstLi);
        }
      }
    }
  };
  xhr.send();
}

function updatePlayerUI(li) {
  document.getElementById('player-title').textContent = li.getAttribute('data-title');
  document.getElementById('player-artist').textContent = li.getAttribute('data-artist');
  document.getElementById('player-genre').textContent = li.getAttribute('data-genre');
  document.getElementById('player-thumb').src = li.getAttribute('data-thumb');
  document.getElementById('player-thumb').alt = li.getAttribute('data-title');

  // Remove active from all
  const items = document.querySelectorAll('.playlist li');
  items.forEach(function (item) { item.classList.remove('active'); });
  li.classList.add('active');
}

function playTrack(li) {
  updatePlayerUI(li);
  const audio = document.getElementById('audio-element');
  audio.src = li.getAttribute('data-src');
  audio.play();
}

loadPlaylist();

// ─── LIGHTBOX ───
const galleryImages = [];

function buildGalleryImages() {
  const items = document.querySelectorAll('.gallery-item img');
  items.forEach(function (img) {
    galleryImages.push({ src: img.src, alt: img.alt });
  });
}

let currentLightboxIndex = 0;

function openLightbox(index) {
  if (galleryImages.length === 0) buildGalleryImages();
  currentLightboxIndex = index;
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  lbImg.src = galleryImages[index].src;
  lbImg.alt = galleryImages[index].alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function changeLightbox(direction) {
  if (galleryImages.length === 0) return;
  currentLightboxIndex = (currentLightboxIndex + direction + galleryImages.length) % galleryImages.length;
  const lbImg = document.getElementById('lightbox-img');
  lbImg.src = galleryImages[currentLightboxIndex].src;
  lbImg.alt = galleryImages[currentLightboxIndex].alt;
}

// Close lightbox on background click
const lightboxEl = document.getElementById('lightbox');
if (lightboxEl) {
  lightboxEl.addEventListener('click', function (e) {
    if (e.target === lightboxEl) closeLightbox();
  });
}

// Close lightbox on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') changeLightbox(-1);
  if (e.key === 'ArrowRight') changeLightbox(1);
});
