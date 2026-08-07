document.addEventListener("DOMContentLoaded", () => {

  /* Ancres douces + active la nav */
  const links = document.querySelectorAll('.pill-nav a');
  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* Apparition au scroll */
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => io.observe(el));

  /* Souligne la section active dans la nav */
  const sections = [...links].map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  const navIO = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.style.color = "");
        const active = links.find(l => l.getAttribute("href") === "#" + entry.target.id);
        if (active) active.style.color = "var(--accent)";
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => navIO.observe(s));
});