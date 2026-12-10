// CENTRAL AUTOMOTIVE PHOTO CATALOG
// Add optimized .avif files to /images, then add an object here.
// Tags: details, street.
const photos = [
  {src:"images/1X0A0902.avif",tag:"street",title:"Classic BMW / Rear Study",alt:"Rear detail of a white classic BMW with a large spoiler and badge"},
  {src:"images/1X0A0856.avif",tag:"details",title:"Carbon / Texture",alt:"Macro detail of a carbon-fiber automotive panel and badge"},
  {src:"images/1X0A0852.avif",tag:"details",title:"Mirror / Reflection",alt:"Turquoise sports car side mirror reflecting a city building with a yellow car behind it"}
];

const gallery = document.getElementById("gallery");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");
let visiblePhotos = photos.slice();
let activeIndex = 0;
let returnFocus = null;

function refreshCounts() {
  document.getElementById("image-count").textContent = String(photos.length).padStart(2, "0");
  document.getElementById("results-count").textContent =
    visiblePhotos.length + (visiblePhotos.length === 1 ? " FRAME" : " FRAMES");
}

function renderGallery() {
  gallery.replaceChildren();
  visiblePhotos.forEach((photo, index) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "gallery-item";
    tile.setAttribute("aria-label", "Open photograph: " + photo.title);

    const frame = document.createElement("span");
    frame.className = "gallery-frame";
    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "eager";
    image.decoding = "async";
    frame.append(image);

    const caption = document.createElement("span");
    caption.className = "gallery-caption";
    const left = document.createElement("span");
    left.className = "gallery-caption-main";
    const title = document.createElement("strong");
    title.textContent = photo.title;
    const tag = document.createElement("small");
    tag.textContent = photo.tag === "street" ? "Street & stance" : "Details & design";
    left.append(title, tag);

    const number = document.createElement("span");
    number.className = "gallery-index";
    number.textContent = String(index + 1).padStart(2, "0");
    caption.append(left, number);
    tile.append(frame, caption);
    tile.addEventListener("click", () => openLightbox(index, tile));
    gallery.append(tile);
  });
  refreshCounts();
}

function setFilter(tag) {
  visiblePhotos = tag === "all" ? photos.slice() : photos.filter(photo => photo.tag === tag);
  filterButtons.forEach(button => {
    const active = button.dataset.filter === tag;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderGallery();
}

function openLightbox(index, source) {
  if (!visiblePhotos.length) return;
  activeIndex = (index + visiblePhotos.length) % visiblePhotos.length;
  returnFocus = source || document.activeElement;
  const photo = visiblePhotos[activeIndex];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  document.getElementById("lightbox-title").textContent = photo.title;
  document.getElementById("lightbox-count").textContent =
    String(activeIndex + 1).padStart(2, "0") + " / " +
    String(visiblePhotos.length).padStart(2, "0");
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-active");
  lightbox.querySelector(".lightbox-close").focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-active");
  lightboxImage.removeAttribute("src");
  if (returnFocus && typeof returnFocus.focus === "function") returnFocus.focus();
}

function stepLightbox(direction) {
  openLightbox(activeIndex + direction, returnFocus);
}

filterButtons.forEach(button => {
  button.setAttribute("aria-pressed", String(button.dataset.filter === "all"));
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => stepLightbox(-1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("is-open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") stepLightbox(-1);
  if (event.key === "ArrowRight") stepLightbox(1);
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("site-nav");
menuButton.addEventListener("click", () => {
  const expanded = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(expanded));
});
navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

setFilter("all");
