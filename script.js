// Small rotating role text, matching the animated headline in the reference.
const roleElement = document.getElementById('role');
const roles = ['Pro', 'Web Designer', 'Developer'];
let roleIndex = 0;

setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleElement.textContent = roles[roleIndex];
}, 2200);

// Highlight the navigation item for the section currently in view.
const navLinks = [...document.querySelectorAll('.navigation a')];
const sections = [...document.querySelectorAll('main section[id]')];

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { threshold: 0.45 });

sections.forEach((section) => observer.observe(section));
