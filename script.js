// Scroll animation for sections
const sections = document.querySelectorAll("section");
const options = { threshold: 0.2 };

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      entry.target.style.animation = "fadeUp 1s ease forwards";
      observer.unobserve(entry.target);
    }
  });
}, options);

sections.forEach(sec => observer.observe(sec));
