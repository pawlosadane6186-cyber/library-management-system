/* ============================================================
   COURSES.JS — search + filter feature
   JS Feature: live search and year-filter on the course grid
============================================================ */

const searchInput = document.getElementById('courseSearch');
const filterBtns  = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-card');
const noResults   = document.getElementById('noResults');

let activeYear = 'all';

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  courseCards.forEach(card => {
    const yearMatch = activeYear === 'all' || card.dataset.year === activeYear;
    const text      = card.textContent.toLowerCase();
    const textMatch = !query || text.includes(query);

    if (yearMatch && textMatch) {
      card.classList.remove('hidden');
      visibleCount++;
    } else {
      card.classList.add('hidden');
    }
  });

  noResults.classList.toggle('hidden', visibleCount > 0);
}

// Live search
searchInput.addEventListener('input', applyFilters);

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeYear = btn.dataset.year;
    applyFilters();
  });
});
