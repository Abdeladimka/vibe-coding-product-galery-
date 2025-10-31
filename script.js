// ---------- Theme Toggle ----------
    const themeSwitch = document.getElementById('themeSwitch');
    const body = document.body;

    themeSwitch.addEventListener('change', () => {
      body.classList.toggle('dark');
    });

    // ---------- Fade-in Animation ----------
    window.addEventListener('load', () => {
      const cards = document.querySelectorAll('.card');
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('fade-in');
        }, index * 200); // Staggered fade-in
      });
    });