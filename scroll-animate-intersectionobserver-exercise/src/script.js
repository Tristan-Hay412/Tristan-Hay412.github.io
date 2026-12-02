const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    target.style.opacity = isIntersecting ? "1" : "0";
  });
});

document.querySelectorAll("div").forEach((element) => observer.observe(element));