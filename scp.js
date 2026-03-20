document.addEventListener("DOMContentLoaded", () => {

  // Typing
  const text = "Créateur de solutions entre nature, construction et digital";
  let i = 0;
  const el = document.getElementById("typing");

  function typing() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 40);
    }
  }
  if (el) typing();

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('active');
      }
    });
  });

  reveals.forEach(el => observer.observe(el));

});