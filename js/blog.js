
// Select the search input and blog container
const searchInput = document.getElementById('searchInput');
const blogCards = document.querySelectorAll('.blog-card');

// Listen for typing in the search input
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();

  blogCards.forEach(card => {
    const title = card.dataset.title.toLowerCase();
    if (title.includes(query)) {
      card.style.display = 'block'; // show matching card
    } else {
      card.style.display = 'none'; // hide non-matching
    }
  });
});

