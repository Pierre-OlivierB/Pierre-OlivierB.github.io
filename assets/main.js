// Animations de la page : apparitions, chapitres du parcours et démos
document.documentElement.classList.add("js");

const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const io = "IntersectionObserver" in window;

/* ---------- 1. Apparitions douces ---------- */
const reveals = document.querySelectorAll(".reveal");
if (io) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  reveals.forEach((el) => obs.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- 2. Parcours : le visuel suit le chapitre lu ---------- */
const steps = document.querySelectorAll(".step");
const scenes = document.querySelectorAll(".scene");
const activer = (i) => {
  steps.forEach((s) => s.classList.toggle("is-active", s.dataset.step === i));
  scenes.forEach((s) => s.classList.toggle("is-active", s.dataset.scene === i));
};
if (io && steps.length) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) activer(e.target.dataset.step); });
  }, { rootMargin: "-50% 0px -40% 0px" });
  steps.forEach((s) => obs.observe(s));
  activer("0");
} else {
  steps.forEach((s) => s.classList.add("is-active"));
}

/* ---------- 3. Démos : les lignes s'écrivent l'une après l'autre ---------- */
const jouer = (bloc) => {
  const items = [...bloc.querySelectorAll(".seq")];
  items.forEach((item, i) => {
    setTimeout(() => {
      const prev = items[i - 1];
      if (prev && prev.hasAttribute("data-hide")) prev.classList.add("off");
      item.classList.add("on");
    }, 400 + i * (item.hasAttribute("data-hide") ? 450 : 520) + (items[i - 1]?.hasAttribute("data-hide") ? 900 : 0));
  });
};
const blocs = document.querySelectorAll("[data-seq]");
if (io && !calme) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { jouer(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  blocs.forEach((b) => obs.observe(b));
} else {
  blocs.forEach((b) => b.querySelectorAll(".seq").forEach((s) => s.classList.add("on")));
}
