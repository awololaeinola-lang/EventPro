document.addEventListener("DOMContentLoaded", function () {

  /* ==============================
     MOBILE SIDE NAVIGATION
  ============================== */

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  const overlay = document.getElementById("overlay");
  const navLinks = document.querySelectorAll("#nav a");

  if (menuBtn && nav && overlay) {

    // Open / Close Menu
    menuBtn.addEventListener("click", () => {
      nav.classList.toggle("show");
      overlay.classList.toggle("show");
      document.body.classList.toggle("no-scroll");
    });

    // Close when clicking overlay
    overlay.addEventListener("click", closeMenu);

    // Close when clicking nav links
    navLinks.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close when pressing ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    });

    function closeMenu() {
      nav.classList.remove("show");
      overlay.classList.remove("show");
      document.body.classList.remove("no-scroll");
    }
  }


  /* ==============================
     COUNTDOWN TIMER
  ============================== */

  function formatTime(time) {
    return time < 10 ? "0" + time : time;
  }

  const eventDate = new Date("May 20, 2026 09:00:00").getTime();
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const countdownContainer = document.querySelector(".countdown");

  if (daysEl && hoursEl && minutesEl && secondsEl) {

    const timer = setInterval(function () {

      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance <= 0) {
        clearInterval(timer);

        if (countdownContainer) {
          countdownContainer.innerHTML =
            "<h2>The Event Has Started 🎉</h2>";
        }

        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      daysEl.innerHTML = formatTime(days);
      hoursEl.innerHTML = formatTime(hours);
      minutesEl.innerHTML = formatTime(minutes);
      secondsEl.innerHTML = formatTime(seconds);

    }, 1000);
  }


  /* ==============================
     FORM SUBMISSION (DEMO SUCCESS)
  ============================== */

  const form = document.getElementById("registrationForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameInput = form.querySelector("input[type='text']");
      const userName = nameInput ? nameInput.value : "Guest";

      alert(`🎉 Thank you ${userName}! Your registration is successful.`);

      form.reset();
    });
  }

});


  /* BLOG SEARCH FILTER */
  const searchInput = document.getElementById('searchInput');
  const blogContainer = document.getElementById('blogContainer');
  const blogCards = blogContainer ? blogContainer.querySelectorAll('.blog-card') : [];

  if(searchInput){
    searchInput.addEventListener('keyup', function(){
      const query = this.value.toLowerCase();

      blogCards.forEach(card => {
        const title = card.dataset.title.toLowerCase();
        if(title.includes(query)){
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
