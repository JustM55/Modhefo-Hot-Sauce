// Mark active nav link based on the current page
document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav__links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("is-active");
  });

  // Contact form fake submit
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.querySelector("[data-form-fields]").style.display = "none";
      form.querySelector("[data-form-button]").style.display = "none";
      form.querySelector("[data-form-msg]").classList.add("is-visible");
    });
  }
});
