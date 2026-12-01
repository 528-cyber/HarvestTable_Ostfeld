const backToTopBtn = document.getElementById("backToTopBtn");

window.addEventListener("scroll", () => {
  // Show after scrolling down 300px; hide when back near the top
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
