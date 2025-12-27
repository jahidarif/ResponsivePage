function toggleSearch() {
  const searchInput = document.querySelector('.search-input');
  if (!searchInput) return;

  if (searchInput.style.display === 'block') {
    searchInput.style.display = 'none';
  } else {
    searchInput.style.display = 'block';
    searchInput.focus();
  }
}

function toggleMenu() {
  const navMenu = document.getElementById('navMenu');
  if (!navMenu) return;

  navMenu.classList.toggle('show');
}

document.addEventListener('click', function(e) {
  const navMenu = document.getElementById('navMenu');
  const hamburger = document.querySelector('.hamburger');

  if (!navMenu || !hamburger) return;

  if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
    navMenu.classList.remove('show');
  }
});

const track = document.querySelector('.slider-track');
const cards = document.querySelectorAll('.slider-card');
const nextBtn = document.querySelector('.right-btn');
const prevBtn = document.querySelector('.left-btn');

const cardWidth = 230;
const visibleCards = 4;
let index = 0;

cards.forEach(card => {
  track.appendChild(card.cloneNode(true));
});

const totalCards = track.children.length;

function updateSlider() {
  track.style.transform = `translateX(-${index * cardWidth}px)`;
}

nextBtn.addEventListener('click', () => {
  index++;
  if (index > totalCards - visibleCards) {
    index = 0;
    track.style.transition = 'none';
    updateSlider();
    requestAnimationFrame(() => {
      track.style.transition = 'transform 0.5s ease';
      index++;
      updateSlider();
    });
  } else {
    updateSlider();
  }
});

prevBtn.addEventListener('click', () => {
  index--;
  if (index < 0) {
    index = totalCards - visibleCards;
    track.style.transition = 'none';
    updateSlider();
    requestAnimationFrame(() => {
      track.style.transition = 'transform 0.5s ease';
      index--;
      updateSlider();
    });
  } else {
    updateSlider();
  }
});

setInterval(() => {
  nextBtn.click();
}, 4000);

function scrollToMunicipality() {
  const section = document.getElementById("graph");
  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}
