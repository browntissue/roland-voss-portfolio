// CENTRAL AUTOMOTIVE PHOTO CATALOG
// Add optimized image files to /images, then add an object here.
// Tags: track, details, street, interior.
const photos = [
  {src:"images/automotive-01-front-detail.webp",tag:"track",title:"No. 77 / Front Detail",alt:"Green Porsche race car with a shark-mouth livery"},
  {src:"images/automotive-02-mirror-study.webp",tag:"details",title:"Mirror Study",alt:"Turquoise sports car side mirror with a yellow car reflected behind it"},
  {src:"images/automotive-03-track-pan.webp",tag:"track",title:"Track Motion I",alt:"Green No. 77 race car panning across a dark race circuit"},
  {src:"images/automotive-04-trackside-pan.webp",tag:"track",title:"Track Motion II",alt:"Green race car captured in a panning shot beside the circuit barrier"},
  {src:"images/automotive-05-wet-weather.webp",tag:"track",title:"Wet-weather Run",alt:"Blue and white race car driving through a wet circuit"},
  {src:"images/automotive-06-wet-circuit.webp",tag:"track",title:"Wet Circuit",alt:"Green No. 77 Porsche race car on a wet track"}
];
const gallery=document.getElementById("gallery");
const filterButtons=[...document.querySelectorAll(".filter-button")];
const lightbox=document.getElementById("lightbox");
const lightboxImage=lightbox.querySelector("img");
let visiblePhotos=photos.slice(),activeIndex=0,returnFocus=null;
function refreshCounts(){
 document.getElementById("image-count").textContent=String(photos.length).padStart(2,"0");
 document.getElementById("results-count").textContent=visiblePhotos.length+(visiblePhotos.length===1?" FRAME":" FRAMES");
}
function renderGallery(){
 gallery.replaceChildren();
 visiblePhotos.forEach((photo,index)=>{
  const tile=document.createElement("button");tile.type="button";tile.className="gallery-item";tile.setAttribute("aria-label","Open photograph: "+photo.title);
  const frame=document.createElement("span");frame.className="gallery-frame";
  const image=document.createElement("img");image.src=photo.src;image.alt=photo.alt;image.loading=index<3?"eager":"lazy";image.decoding="async";frame.append(image);
  const caption=document.createElement("span");caption.className="gallery-caption";
  const left=document.createElement("span");left.className="gallery-caption-main";
  const title=document.createElement("strong");title.textContent=photo.title;
  const tag=document.createElement("small");tag.textContent=photo.tag==="track"?"Track & motion":"Details & design";
  left.append(title,tag);const number=document.createElement("span");number.className="gallery-index";number.textContent=String(index+1).padStart(2,"0");
  caption.append(left,number);tile.append(frame,caption);tile.addEventListener("click",()=>openLightbox(index,tile));gallery.append(tile);
 });
 refreshCounts();
}
function setFilter(tag){
 visiblePhotos=tag==="all"?photos.slice():photos.filter(photo=>photo.tag===tag);
 filterButtons.forEach(button=>{const active=button.dataset.filter===tag;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active));});
 renderGallery();
}
function openLightbox(index,source){
 if(!visiblePhotos.length)return;activeIndex=(index+visiblePhotos.length)%visiblePhotos.length;returnFocus=source||document.activeElement;
 const photo=visiblePhotos[activeIndex];lightboxImage.src=photo.src;lightboxImage.alt=photo.alt;
 document.getElementById("lightbox-title").textContent=photo.title;
 document.getElementById("lightbox-count").textContent=String(activeIndex+1).padStart(2,"0")+" / "+String(visiblePhotos.length).padStart(2,"0");
 lightbox.classList.add("is-open");lightbox.setAttribute("aria-hidden","false");document.body.classList.add("lightbox-active");lightbox.querySelector(".lightbox-close").focus();
}
function closeLightbox(){
 lightbox.classList.remove("is-open");lightbox.setAttribute("aria-hidden","true");document.body.classList.remove("lightbox-active");lightboxImage.removeAttribute("src");
 if(returnFocus&&typeof returnFocus.focus==="function")returnFocus.focus();
}
function stepLightbox(direction){openLightbox(activeIndex+direction,returnFocus);}
filterButtons.forEach(button=>button.addEventListener("click",()=>setFilter(button.dataset.filter)));
lightbox.querySelector(".lightbox-close").addEventListener("click",closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click",()=>stepLightbox(-1));
lightbox.querySelector(".lightbox-next").addEventListener("click",()=>stepLightbox(1));
lightbox.addEventListener("click",event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener("keydown",event=>{
 if(!lightbox.classList.contains("is-open"))return;
 if(event.key==="Escape")closeLightbox();if(event.key==="ArrowLeft")stepLightbox(-1);if(event.key==="ArrowRight")stepLightbox(1);
});
const menuButton=document.querySelector(".menu-toggle"),navigation=document.getElementById("site-nav");
menuButton.addEventListener("click",()=>{const expanded=navigation.classList.toggle("is-open");menuButton.setAttribute("aria-expanded",String(expanded));});
navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navigation.classList.remove("is-open");menuButton.setAttribute("aria-expanded","false");}));
setFilter("all");
