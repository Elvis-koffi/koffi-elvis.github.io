const metier = document.querySelector(".metier");
metier.textContent = "Développeur Web Full Stack Junior";

const dispo = document.createElement("p");
dispo.textContent = "Disponible immédiatement";
document.querySelector("header div").append(dispo);

document.querySelector("#annee").textContent = new Date().getFullYear();

const btnTel = document.querySelector("#btn-tel");
const tel = document.querySelector("#tel");

btnTel.addEventListener("click", function () {
  if (tel.hidden) {
    tel.hidden = false;
    btnTel.textContent = "Masquer mon numéro";
  } else {
    tel.hidden = true;
    btnTel.textContent = "Afficher mon numéro";
  }
});

const btnTheme = document.querySelector("#btn-theme");

// Au chargement : relire le choix
if (localStorage.getItem("theme") === "sombre") {
  document.body.classList.add("sombre");
}

btnTheme.addEventListener("click", function () {
  const sombre = document.body.classList.toggle("sombre");
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
});



const competences = ["Front-end: HTML5, CSS3, JavaScript, React", "Back-end: Node.js, Express.js, PHP", "Bases de données: MongoDB, MySQL, Cloud Firestore", "Mobile: Flutter, Dart, Firebase(Authentication) ", "Notions: intelligence artificielle, Internetdes objets, matériel et logiciel"];
const liste = document.querySelector("#competences");

competences.forEach(function (competence) {
  const li = document.createElement("li");
  li.textContent = competence;
  liste.append(li);
});

const experiences = [
  { poste: "Stage pratique et formation – Développement web MERN Stack", entreprise: "Zeetron networks, Inde", annees: "06/05/2024 – 19/06/2024" },
  { poste: "Stage pratique et formation – Développement web Full Stack", entreprise: "Elevate University, Abidjan", annees: "30/11/2026 (en cours)" },
  { poste: "Responsable SEO et réseaux sociaux / Professeur de français et d’anglais", entreprise: "French tweets Pvt. Ldt., Inde", annees: "02/2025 – 11/2025" }
];

const zone = document.querySelector("#experiences");

experiences.forEach(function (e) {
  zone.innerHTML += `<h3>${e.poste}</h3><p>${e.entreprise} · ${e.annees}</p>`;
});

const recherche = document.querySelector("#recherche");

recherche.addEventListener("input", function () {
  const mot = recherche.value.toLowerCase();
  liste.querySelectorAll("li").forEach(function (li) {
    li.hidden = !li.textContent.toLowerCase().includes(mot);
  });
});

const formulaire = document.querySelector("#contact-form");
const merci = document.querySelector("#merci");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
  const nom = document.querySelector("#nom").value.trim();

if (nom === "") {
  merci.textContent = "Écris ton nom avant d'envoyer.";
  return;
}

merci.textContent = `Merci ${nom} ! Je te réponds très vite.`;
});

