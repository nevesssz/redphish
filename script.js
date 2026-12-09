// Menu mobile
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".nav__links a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", false);
  })
);

// Formulário de contacto (sem servidor: apenas confirma no ecrã)
const form = document.getElementById("contact-form");
const msg = form.querySelector(".form__msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = form.nome.value.trim().split(" ")[0];
  msg.textContent = `Obrigado, ${nome}! Entraremos em contacto em breve.`;
  form.reset();
});
