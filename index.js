// Toggle Search Input
function toggleSearch() {
  const searchInput = document.querySelector('.search-input');
  if (!searchInput) return;

  // Toggle visibility
  if (searchInput.style.display === 'block') {
    searchInput.style.display = 'none';
  } else {
    searchInput.style.display = 'block';
    searchInput.focus(); // focus when shown
  }
}

// Toggle Mobile Navigation
function toggleMenu() {
  const navMenu = document.getElementById('navMenu');
  if (!navMenu) return;

  navMenu.classList.toggle('show');
}

// Optional: Close menu when clicking outside (mobile)
document.addEventListener('click', function(e) {
  const navMenu = document.getElementById('navMenu');
  const hamburger = document.querySelector('.hamburger');
  
  if (!navMenu || !hamburger) return;

  if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
    navMenu.classList.remove('show');
  }
});

/* ================= CARD SLIDER LOGIC ================= */

const track = document.querySelector('.slider-track');
const cards = document.querySelectorAll('.slider-card');
const nextBtn = document.querySelector('.right-btn');
const prevBtn = document.querySelector('.left-btn');

const cardWidth = 230; // card + margin
const visibleCards = 4;
let index = 0;

/* Clone cards for infinite loop */
cards.forEach(card => {
  track.appendChild(card.cloneNode(true));
});

const totalCards = track.children.length;

function updateSlider() {
  track.style.transform = `translateX(-${index * cardWidth}px)`;
}

/* Move LEFT by default */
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

/* Move RIGHT */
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

/* Auto move left */
setInterval(() => {
  nextBtn.click();
}, 4000);

