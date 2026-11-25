// Menu burger
const burger = document.getElementById("burger");
if (burger) {
  burger.addEventListener("click", () => {
    document.querySelector(".menu").classList.toggle("ouvert");
  });
}

// Onglets SISR / SLAM
document.querySelectorAll(".onglet").forEach(bouton => {
  bouton.addEventListener("click", () => {
    document.querySelectorAll(".onglet, .contenu").forEach(el => el.classList.remove("actif"));
    bouton.classList.add("actif");
    document.getElementById(bouton.dataset.cible).classList.add("actif");
  });
});

// Apparition au défilement
const observateur = new IntersectionObserver(entrees => {
  entrees.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.15 });
document.querySelectorAll(".cache").forEach(el => observateur.observe(el));

// Formulaire de contact (simulation, rien n'est envoyé)
const form = document.getElementById("form-contact");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const retour = document.getElementById("message-retour");
    retour.textContent = "Merci " + form.nom.value + ", votre message a bien été pris en compte !";
    retour.style.color = "green";
    form.reset();
  });
}
