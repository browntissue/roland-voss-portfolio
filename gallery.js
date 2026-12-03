// CENTRAL PHOTO CATALOG
// Add files to /images and add metadata here. Supported categories:
// automotive, hospitality, landscape, travel, experimental.
// Example: {src:"images/track-car.webp",category:"automotive",title:"Late Apex",alt:"Car entering a corner",date:"2026",location:"Watkins Glen, NY",camera:"Canon 5D Mark III",lens:"EF 24–105mm f/4L"}
const photos = [
 {src:"images/automotive-01-front-detail.webp",category:"automotive",title:"No. 77 — Front Three-quarter",alt:"Close view of a green Porsche race car with a shark-mouth livery"},
 {src:"images/automotive-02-mirror-study.webp",category:"automotive",title:"Mirror Study",alt:"Close-up of a turquoise sports car side mirror with a yellow car reflected behind it"},
 {src:"images/automotive-03-track-pan.webp",category:"automotive",title:"Track Motion I",alt:"Green No. 77 race car panning across a dark race circuit"},
 {src:"images/automotive-04-trackside-pan.webp",category:"automotive",title:"Track Motion II",alt:"Green race car captured in a panning shot beside the circuit barrier"},
 {src:"images/automotive-05-wet-weather.webp",category:"automotive",title:"Wet-weather Run",alt:"Blue and white race car driving through a wet circuit"},
 {src:"images/automotive-06-wet-circuit.webp",category:"automotive",title:"Wet Circuit",alt:"Green No. 77 Porsche race car on a wet track"}
];
const categories = [
 {id:"automotive",name:"Automotive",sub:"Motion, form & mechanical detail",title:"Automotive\nphotography",style:"",featured:true},
 {id:"hospitality",name:"Restaurant & hospitality",sub:"Spaces, food & atmosphere",title:"Restaurant &\nhospitality",style:"warm"},
 {id:"landscape",name:"Landscape & nature",sub:"Scale, texture & quiet moments",title:"Landscape\n& nature",style:"dark"},
 {id:"travel",name:"Travel & architecture",sub:"Places and built environments",title:"Travel &\narchitecture",style:"blue"},
 {id:"experimental",name:"Creative & experimental",sub:"Light, abstraction & exploration",title:"Creative &\nexperimental",style:"olive"}
];
const categoryRoot=document.getElementById("categories");
const gallery=document.getElementById("gallery");
const filterButtons=[...document.querySelectorAll(".filters button")];
let activeFilter="all",current=0;
function renderCategories(){
 categoryRoot.innerHTML="";
 categories.forEach((cat,i)=>{
  const count=photos.filter(p=>p.category===cat.id).length;
  const card=document.createElement("a");card.href="#gallery";card.className="category-card"+(cat.featured?" wide":"");card.dataset.category=cat.id;
  const visual=document.createElement("div");visual.className="category-visual "+(cat.style||""); if(cat.id==="automotive"){visual.classList.add("photo");const cover=document.createElement("img");cover.src="images/automotive-03-track-pan.webp";cover.alt="Green race car captured in motion on track";cover.loading="lazy";visual.append(cover);}
  const label=document.createElement("span");label.textContent=String(i+1).padStart(2,"0")+" / CATEGORY";
  const heading=document.createElement("b");heading.innerHTML=cat.title.replace("\n","<br>");
  const note=document.createElement("i");note.textContent=count?count+" photographs":"Image collection coming soon";
  visual.append(label,heading,note);
  const meta=document.createElement("div");meta.className="category-meta";
  const text=document.createElement("div");const h=document.createElement("h3");h.textContent=cat.name;const p=document.createElement("p");p.textContent=cat.sub;text.append(h,p);
  const action=document.createElement("span");action.textContent="Explore ↗";meta.append(text,action);card.append(visual,meta);
  card.addEventListener("click",e=>{e.preventDefault();setFilter(cat.id);document.getElementById("gallery").scrollIntoView({behavior:"smooth"});});
  categoryRoot.append(card);
 });
}
function setFilter(filter){
 activeFilter=filter;filterButtons.forEach(b=>b.classList.toggle("selected",b.dataset.filter===filter));
 const cat=categories.find(c=>c.id===filter);
 document.getElementById("gallery-title").textContent=filter==="all"?"Selected photographs":cat.name+" — selected frames";
 renderGallery();
}
function renderGallery(){
 const items=photos.filter(p=>activeFilter==="all"||p.category===activeFilter);
 gallery.innerHTML="";
 if(!items.length){const empty=document.createElement("div");empty.className="gallery-empty";const title=document.createElement("b");title.textContent="＋";const desc=document.createElement("p");desc.textContent=activeFilter==="all"?"New photographs will be added here.":"Photographs in this category are being prepared.";const note=document.createElement("small");note.textContent="No stock or generated images are used in this portfolio.";empty.append(title,desc,note);gallery.append(empty);return;}
 items.forEach(photo=>{
  const index=photos.indexOf(photo);const btn=document.createElement("button");btn.className="photo-tile";btn.type="button";
  const img=document.createElement("img");img.src=photo.src;img.alt=photo.alt||photo.title||"Portfolio photograph";img.loading="lazy";img.decoding="async";
  const cap=document.createElement("span");cap.className="photo-caption";const title=document.createElement("strong");title.textContent=photo.title||"Untitled";const detail=document.createElement("small");detail.textContent=categories.find(c=>c.id===photo.category)?.name||photo.category;cap.append(title,detail);btn.append(img,cap);btn.addEventListener("click",()=>showPhoto(index));gallery.append(btn);
 });
}
const lightbox=document.getElementById("lightbox");
function showPhoto(i){if(!photos.length)return;current=(i+photos.length)%photos.length;const p=photos[current];const img=lightbox.querySelector("img");img.src=p.src;img.alt=p.alt||p.title||"Portfolio photograph";document.getElementById("lightbox-title").textContent=[p.title,p.date,p.location,p.camera,p.lens].filter(Boolean).join(" · ");document.getElementById("lightbox-count").textContent=(current+1)+" / "+photos.length;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closePhoto(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");document.body.style.overflow="";}
lightbox.querySelector(".close").addEventListener("click",closePhoto);
lightbox.querySelector(".prev").addEventListener("click",()=>showPhoto(current-1));
lightbox.querySelector(".next").addEventListener("click",()=>showPhoto(current+1));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closePhoto();});
document.addEventListener("keydown",e=>{if(!lightbox.classList.contains("open"))return;if(e.key==="Escape")closePhoto();if(e.key==="ArrowLeft")showPhoto(current-1);if(e.key==="ArrowRight")showPhoto(current+1);});
document.querySelectorAll(".filters button").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
const menu=document.querySelector(".menu"),nav=document.getElementById("nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
renderCategories();renderGallery();
