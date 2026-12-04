const appRoot = document.querySelector("#app");
const nav = document.querySelector("#primary-nav");
const menuToggle = document.querySelector(".menu-toggle");
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const galleryImages = [
  ["Forest canopy", "./Assets/images/img4.jpg"],
  ["Mountain wilderness", "./Assets/images/img1.jpg"],
  ["Wild landscapes", "./Assets/images/img3.jpg"],
  ["Quiet green spaces", "./Assets/images/img2.jpg"],
  ["Earth's textures", "./Assets/images/img5.jpg"],
  ["A world of colour", "./Assets/images/img6.jpg"],
  ["Natural patterns", "./Assets/images/img7.jpg"],
  ["Open horizons", "./Assets/images/img8.jpg"],
  ["Into the wild", "./Assets/images/img9.jpg"]
];

import { normalizePath, resolveRoute } from "./router.js";

function imageCard([label, src]) {
  return `<article class="photo-card"><img src="${src}" alt="${label}" loading="lazy"><span>${label}</span></article>`;
}

function homeView() {
  return `<section class="container hero view">
    <div class="hero-copy">
      <span class="eyebrow">A little closer to the natural world</span>
      <h1>Find your place in the <em>wild.</em></h1>
      <p class="lead">Take a moment to explore the landscapes, colours and quiet beauty that make our planet extraordinary.</p>
      <div class="hero-actions"><a class="btn" href="/gallery" data-link>Explore the gallery ↗</a><a class="btn btn-light" href="/about" data-link>Our purpose</a></div>
      <div class="stat-row"><div class="stat"><strong>01</strong><span>Planet to protect</span></div><div class="stat"><strong>∞</strong><span>Reasons to care</span></div><div class="stat"><strong>100%</strong><span>Worth exploring</span></div></div>
    </div>
    <div class="hero-image"><img src="./Assets/heroImage.jpg" alt="A scenic natural landscape"></div>
  </section>
  <section class="section" style="background:var(--mint)"><div class="container">
    <div class="section-heading"><span class="eyebrow">Discover</span><h2>Beauty in every detail</h2><p>Explore a small collection of moments from the natural world.</p></div>
    <div class="preview-grid">${galleryImages.slice(0,3).map(imageCard).join("")}</div>
    <div class="hero-actions" style="justify-content:center"><a class="btn" href="/gallery" data-link>View all photographs</a></div>
  </div></section>`;
}

function galleryView() {
  return `<section class="container view"><div class="page-intro"><span class="eyebrow">Visual journal</span><h1>Nature gallery</h1><p class="lead">A collection of landscapes and details that remind us why the natural world deserves our attention.</p></div><div class="gallery-grid section" style="padding-top:10px">${galleryImages.map(imageCard).join("")}</div></section>`;
}

function aboutView() {
  return `<section class="container view"><div class="page-intro"><span class="eyebrow">Why NATURE exists</span><h1>More than a view.</h1><p class="lead">Nature is not just scenery — it is the living system that makes our everyday lives possible.</p></div>
  <div class="split section"><img src="./Assets/images/img10.jpg" alt="Green natural landscape"><div><span class="eyebrow">Our perspective</span><h2>Every small action matters.</h2><p class="lead">Fresh air, clean water, healthy soil and biodiversity are all connected. Protecting nature begins with understanding its value and making thoughtful choices in our daily lives.</p><div class="feature-list"><div class="feature"><strong>Notice the details</strong><span>Spend time learning about the environment around you.</span></div><div class="feature"><strong>Choose responsibly</strong><span>Reduce waste and respect natural spaces.</span></div><div class="feature"><strong>Share awareness</strong><span>Encourage others to care for the planet.</span></div></div></div></div></section>`;
}

function contactView() {
  return `<section class="container view"><div class="page-intro"><span class="eyebrow">Start a conversation</span><h1>Stay connected.</h1><p class="lead">Have an idea, a question or a nature story to share? Send us a message.</p></div>
  <div class="contact-panel"><div class="contact-info"><span class="eyebrow" style="color:#b8e0c4">Get in touch</span><h2>We'd love to hear from you.</h2><p>This demo form validates your details in the browser. It does not send data to a server.</p><p>🌿 Explore · Learn · Protect</p></div>
  <form class="contact-form" id="contact-form"><label>Your name<input name="name" type="text" minlength="2" required placeholder="Enter your name"></label><label>Email address<input name="email" type="email" required placeholder="you@example.com"></label><label>Message<textarea name="message" rows="5" minlength="10" required placeholder="Write your message"></textarea></label><button class="btn" type="submit">Validate message</button><p class="form-message" id="form-message" role="status" aria-live="polite"></p></form></div></section>`;
}

const views = { home: homeView, gallery: galleryView, about: aboutView, contact: contactView };

function updateActiveLink(route) {
  nav?.querySelectorAll("a[data-link]").forEach((link) => {
    const target = normalizePath(new URL(link.href).pathname);
    link.toggleAttribute("aria-current", resolveRoute(target) === route);
    if (resolveRoute(target) === route) link.setAttribute("aria-current", "page");
  });
}

export function renderRoute(pathname = window.location.pathname) {
  const route = resolveRoute(pathname);
  const view = views[route] || (() => `<section class="not-found view"><span class="eyebrow">404 · Page not found</span><h1>That trail ends here.</h1><p class="lead" style="margin:0 auto 25px">The page you requested doesn't exist. Return to the homepage and keep exploring.</p><a class="btn" href="/" data-link>Back to home</a></section>`);
  appRoot.innerHTML = view();
  updateActiveLink(route);
  closeMenu();
  return route;
}

function closeMenu() {
  nav?.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
}

function navigate(url, { replace = false } = {}) {
  const destination = new URL(url, window.location.origin);
  if (destination.origin !== window.location.origin) return;
  if (replace) history.replaceState({}, "", destination.pathname);
  else history.pushState({}, "", destination.pathname);
  renderRoute(destination.pathname);
  appRoot?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-link]");
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = new URL(link.href, window.location.href);
  if (target.origin !== window.location.origin) return;
  event.preventDefault();
  navigate(target.href);
});

window.addEventListener("popstate", () => renderRoute(window.location.pathname));

menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.addEventListener("submit", (event) => {
  if (event.target.id !== "contact-form") return;
  event.preventDefault();
  const form = event.target;
  if (!form.reportValidity()) return;
  const message = document.querySelector("#form-message");
  if (message) message.textContent = "Your details are valid. This demo does not transmit the message.";
  form.reset();
});

window.addEventListener("DOMContentLoaded", () => {
  renderRoute(window.location.pathname);
  if (window.location.pathname !== normalizePath(window.location.pathname)) {
    history.replaceState({}, "", normalizePath(window.location.pathname));
  }
});
