const $ = (selector) => document.querySelector(selector);
if (location.protocol !== "file:") $("header .logo").href = "./";

// Assemble the address only on activation, keeping it out of the DOM.
function openEmail() {
  const address = ["civejlip.askela", "moc.liamg"]
    .map((part) => Array.from(part).reverse().join(""))
    .join("@");
  window.location.assign("mailto:" + address);
}
for (const button of document.querySelectorAll("[data-email]")) {
  button.addEventListener("click", openEmail);
}

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Belgrade",
  hour: "2-digit",
  minute: "2-digit",
  timeZoneName: "short",
});
function updateTime() {
  const now = new Date();
  const hour = Number(clock.formatToParts(now).find(part => part.type === "hour").value);
  $("time").textContent = clock.format(now);
  $(".local-time use").setAttribute("href", hour >= 6 && hour < 18 ? "#day" : "#night");
  $("#year").textContent = now.getFullYear();
}
updateTime();
setInterval(updateTime, 10000);

const projects = [
  [
    "JetASAP",
    "jetasap",
    "Web application, API",
    2022,
    "#abc9e1",
    "I built JetASAP’s public site and web app so travelers could find private flights directly through charter operators. I also helped design the database and build the API behind the app.",
  ],
  [
    "Choovie Rentals",
    "choovie",
    "Subscription platform",
    2023,
    "#e8b59a",
    "Choovie rents movies by mail. I built the subscription site where members choose what to watch next and set the order their discs arrive in.",
  ],
  [
    "Mihano Momosa",
    "mihano",
    "E-commerce",
    2020,
    "#d7cfc0",
    "I built an online store for Serbian fashion label Mihano Momosa. The collection photography doubles as a way to shop, taking visitors from a full look to the individual pieces they can buy.",
  ],
  [
    "Keramika Jovanović",
    "kj",
    "Web and mobile development",
    2026,
    "#afc5b4",
    "I worked on Keramika Jovanović’s website and apps. Customers can start with a finished bathroom they like or go straight to comparing tiles, taps and shower enclosures before a showroom visit.",
  ],
  [
    "Sparrow Jets",
    "sparrow_jets",
    "Web and mobile development",
    2023,
    "#d2c6b7",
    "I built Sparrow Jets’ public website and the web and mobile apps used by the people on both sides of a private flight booking.",
  ],
  [
    "TaxPilot",
    "taxpilot",
    "Website",
    2020,
    "#f4d891",
    "TaxPilot helps performers and other freelancers in the entertainment industry keep up with tax paperwork. I built the landing page that walks visitors through the app’s features and lets them sign up for updates by email.",
  ],
  [
    "Iris Jets",
    "irisjets",
    "WordPress",
    2023,
    "#bbcbd7",
    "Iris Jets had a static HTML site explaining how clients could lease a share of a private aircraft. I moved the site to WordPress and refreshed the layout. That gave the team a way to update the details of their leasing program without editing HTML.",
  ],
  [
    "Leevi Health",
    "leevi",
    "Product website",
    2022,
    "#c4d3ba",
    "I built Leevi Health’s product site and a German-language blog where parents can find advice on feeding, child development and safety at home.",
  ],
  [
    "Merryl Tengesdal",
    "merryl",
    "Website",
    2026,
    "#a4b8c2",
    "I built Colonel Merryl Tengesdal’s site around her years flying the U-2, her memoir Breaking Formation and her work as a speaker.",
    "https://merryltengesdal.com/",
  ],
  [
    "Experience Aviation",
    "experience-aviation",
    "Website",
    2025,
    "#d5b7aa",
    "I built a website for Captain Barrington Irving’s nonprofit. Families can explore hands-on aviation programs, and sponsors can use the scholarship form to help fund a student’s training.",
  ],
  [
    "Literary Aviatrix",
    "literary-aviatrix",
    "Website",
    2025,
    "#a7cece",
    "I built a website for readers interested in women in aviation. They can browse the book catalog, listen to interviews with the authors and find the next book club pick.",
    "https://literaryaviatrix.com/",
  ],
  [
    "Future Flight Global",
    "ffg",
    "Website",
    2025,
    "#e7c6b3",
    "The site lays out how Future Flight Global plans to operate new aircraft and what it takes to support them on the ground.",
    "https://ffg.aero/",
  ],
  [
    "Cathyrine Lilo Armandie",
    "lilo",
    "Website",
    2025,
    "#b8aece",
    "I built a site for combat aviator and coach Cathyrine “Lilo” Armandie where visitors can listen to her podcast Lies My Ego Told Me, read her essays and explore coaching options.",
    "https://liesmyego.com/",
  ],
  [
    "Epicelya Therapeutics",
    "epicelya",
    "Website",
    2025,
    "#9fbec4",
    "I built a site where researchers and potential partners can explore Epicelya’s work on mRNA therapies and see which treatments are in development.",
    "https://epicelya.com/",
  ],
  [
    "Homebuyer’s Agency",
    "homebuyer",
    "Website",
    2025,
    "#b9c7b3",
    "Homebuyers in England and Wales can compare fixed fees and decide whether they need help with one step or the entire purchase.",
    "https://homebuyer.agency/",
  ],
  [
    "Sarah Kalmeta",
    "sarah-kalmeta",
    "Website",
    2025,
    "#a0b5c5",
    "I built Sarah Kalmeta’s website for event organizers looking for a keynote speaker or host. Her background in aviation gives context to her talks on how teams communicate and make decisions under pressure.",
    "https://sarahkalmeta.com/",
  ],
  [
    "Theresa Claiborne",
    "theresa",
    "Website",
    2025,
    "#c8b6aa",
    "I built a personal site for pilot Theresa Claiborne, with her aviation story, press coverage and a way to book her for events.",
    "https://theresaclaiborne.com/",
  ],
  [
    "Caroline “Blaze” Jensen",
    "blaze",
    "Website",
    2024,
    "#e1b5a6",
    "Event organizers can see former F-16 pilot Caroline “Blaze” Jensen on stage and decide which of her talks fits their audience.",
    "https://blazejensen.com/",
  ],
  [
    "Autonomous Insights Today",
    "autonomous",
    "Website",
    2024,
    "#aebfcf",
    "Rob Wesley’s site introduces his work on autonomous systems across aviation, defense and space, alongside his approach to leadership.",
    "https://autonomousinsightstoday.com/",
  ],
  [
    "Evolve Currency Management",
    "evolve",
    "Website",
    2024,
    "#bdb8d4",
    "I organized Evolve’s currency services around what people need to do, from sending money abroad to managing exchange rate risk for a business.",
    "https://evolvecurrency.com/",
  ],
  [
    "LD Aviation Services",
    "ld",
    "Website",
    2024,
    "#b6ccd3",
    "The site shows flight departments how LD Aviation can take on scheduling and charter sales. It also houses the team’s podcast and training resources.",
    "https://ldaviationservices.com/",
  ],
  [
    "HELLAY Australia",
    "hellay",
    "Website",
    2024,
    "#e5c38c",
    "Food and beverage companies can explore Hellay’s range of ingredients and see how the team develops and manufactures custom powder blends.",
    "https://www.hellay.com.au/",
  ],
  [
    "Shaesta Waiz",
    "shaesta",
    "Website",
    2024,
    "#acc7e0",
    "I built Shaesta’s site around her solo flight around the world, with space for her podcast, writing and work with aspiring pilots.",
    "https://shaestawaiz.com/",
  ],
  [
    "Community Federation of New Jersey",
    "cfonj",
    "Website",
    2023,
    "#b6c7df",
    "The federation uses the site to explain its advocacy work on the Jersey Shore and recruit volunteers for local voter outreach.",
    "https://cfonj.org/",
  ],
  [
    "Breeze Airways",
    "breeze",
    "Careers page",
    2022,
    "#a5d3e6",
    "I built the careers page for Breeze Airways so candidates could explore what it’s like to work in the cockpit, in the cabin or on the ground.",
    "https://jobs.flybreeze.com/",
  ],
  [
    "Dream Prints",
    "dream",
    "Website",
    2022,
    "#eac1bc",
    "I built a wallpaper catalog where visitors can browse designer collections and compare materials for spaces like bathrooms and recording studios.",
    "https://dream-prints.com/",
  ],
  [
    "Jack & Bry",
    "jackbry",
    "Website",
    2022,
    "#e8b6ac",
    "I built Jack & Bry’s site for home cooks and restaurant teams. Visitors can find jackfruit burgers in stores or ask about custom pizza toppings for their menus.",
    "https://www.jackandbry.com/",
  ],
  [
    "Aeronautical Systems",
    "aero",
    "Website",
    2021,
    "#c4ced6",
    "Aircraft owners and buyers can review the firm’s appraisal services, read answers to common valuation questions and contact an appraiser.",
    "https://planeman.com/",
  ],
  [
    "OnTruck",
    "ontruck",
    "Website",
    2021,
    "#eed08b",
    "I built the German website for OnTruck, where brands can browse truck advertising campaigns and plan how their own designs will look on the road.",
    "https://www.ontruck.eu/",
  ],
  [
    "Luxury Guide USA",
    "lgusa",
    "Website",
    2021,
    "#bbc6cd",
    "I built the web edition of Luxury Guide USA so readers could find the people and places behind the South Florida homes featured in the magazine.",
    "https://luxuryguideusa.com/",
  ],
];
const aviationProjects = new Set([
  "experience-aviation", "literary-aviatrix", "merryl", "ffg", "lilo", "sarah-kalmeta", "theresa", "blaze", "ld", "shaesta",
  "irisjets", "sparrow_jets", "jetasap", "breeze", "aero",
]);
const dialog = $("#details");
projects.sort(([, , , yearA], [, , , yearB]) => yearB - yearA);
const apps = new Set(["jetasap", "sparrow_jets", "kj", "choovie"]);
const stores = new Set(["mihano", "choovie", "kj", "jackbry"]);
const categories = {
  All: () => true,
  Aviation: (file) => aviationProjects.has(file),
  "Web Apps": (file) => apps.has(file),
  Websites: (file) => !apps.has(file) && !stores.has(file),
  eCommerce: (file) => stores.has(file),
};

const highlights = {
  "literary-aviatrix": "Book catalog · Podcast episodes and show notes · Book club",
  "experience-aviation": "Student and adult programs · Scholarship funding form · News and press",
  jetasap: "Charter comparisons · Empty-leg flight search",
  choovie: "Movie catalog · Personal rental queues · Blu-ray and 4K UHD formats",
  mihano: "Shoppable collections · Product detail pages · Payment gateway",
  kj: "Bathroom inspiration gallery · Product catalog across multiple categories",
  sparrow_jets: "Separate workflows for charter clients, aircraft operators and managers",
  taxpilot: "App feature walkthrough · Email signup for launch updates",
  irisjets: "Editable leasing information · Updated page layouts",
  leevi: "Latest article on the homepage · Topic browsing · Archive search",
  merryl: "Speaking engagements · Memoir page · Merchandise shop",
  ffg: "Aircraft overview · Ground infrastructure overview",
  lilo: "Podcast playback · Essay archive · Coaching options",
  epicelya: "Research overview · Drug development pipeline",
  homebuyer: "Fixed-fee comparison · Individual services and full purchase support",
  "sarah-kalmeta": "Speaker profile · Keynotes and event hosting · Contact link",
  theresa: "Pilot biography · Press coverage · Speaking inquiries",
  blaze: "Keynote videos · Speaker media kit · Availability requests",
  autonomous: "Work in aviation, defense and space · Leadership insights",
  evolve: "Separate paths for personal transfers and business currency risk",
  ld: "Flight scheduling services · Podcast library · Training resources",
  hellay: "Ingredient catalog · Custom powder blending and manufacturing services",
  shaesta: "Solo flight story · Podcast episodes · Aviation outreach",
  cfonj: "Local advocacy campaigns · Volunteer recruitment for voter outreach",
  breeze: "Department navigation · Direct links to open positions",
  dream: "Designer collections · Material guides by room type",
  jackbry: "Retail stockists · Custom product inquiries for restaurants",
  aero: "Aircraft appraisal services · Valuation FAQ · Appraiser contact",
  ontruck: "Campaign gallery · Truck advertising design examples",
  lgusa: "Neighborhood guides · Interior design features · Local designer directory",
};
const roles = {
  jetasap: "Full-stack development, database and API design",
  kj: "Website, web app and mobile development",
  sparrow_jets: "Website, web app and mobile development",
  choovie: "Subscription platform development",
  irisjets: "HTML to WordPress migration",
  mihano: "Store development and payment integration",
  leevi: "Product site and blog development",
  breeze: "Careers page development",
  dream: "Product catalog development",
  taxpilot: "Landing page development",
};
const slugs = {
  kj: "keramika-jovanovic",
  ffg: "future-flight-global",
  ld: "ld-aviation",
  aero: "aeronautical-systems",
  lgusa: "luxury-guide-usa",
  jackbry: "jack-and-bry",
  sparrow_jets: "sparrow-jets",
  mihano: "mihano-momosa",
  choovie: "choovie-rentals",
  blaze: "caroline-blaze-jensen",
  merryl: "merryl-tengesdal",
  shaesta: "shaesta-waiz",
  theresa: "theresa-claiborne",
  lilo: "cathyrine-lilo-armandie",
  breeze: "breeze-airways",
  dream: "dream-prints",
  irisjets: "iris-jets",
  leevi: "leevi-health",
};
const grid = $(".grid");
const more = $(".more");
let category = "All",
  expanded = false,
  current,
  collection;
const entries = projects.map(([name, file, role, year, color, story, url]) => {
  const button = document.createElement("button");
  button.className = "card";
  button.setAttribute("aria-haspopup", "dialog");
  const metadata = [role, aviationProjects.has(file) && "Aviation", year]
    .filter(Boolean)
    .join(" / ");
  const preview = ["kj","merryl","experience-aviation","literary-aviatrix","ffg","lilo","sarah-kalmeta"].includes(file)
    ? `srcset="media/small/thumbs-${file}.webp 520w, media/thumbs/${file}.webp 760w" sizes="(max-width:760px) 77vw, 510px"`
    : "";
  button.innerHTML = `<span class="frame" style="--color:${color}"><img width="760" height="536" ${preview} src="media/thumbs/${file}.webp" decoding="async" loading="lazy" alt=""></span><span class="label">${name}<svg><use href="#arrow"/></svg></span><small>${metadata}</small>`;
  grid.append(button);
  const entry = {
    name,
    file,
    color,
    story,
    url,
    button,
    metadata,
    hash: "#project/" + (slugs[file] || file),
  };
  button.onclick = () => openProject(entry);
  return entry;
});
const matching = (key) =>
  entries.filter((entry) => categories[key](entry.file));
const filters = Object.keys(categories).map((key) => {
  const button = document.createElement("button");
  button.innerHTML = `${key} <span>${matching(key).length}</span>`;
  button.onclick = () => {
    if (category === key) return;
    stopExpansion();
    category = key;
    expanded = false;
    renderWork(true);
  };
  $(".filters").append(button);
  return button;
});
function renderWork(animate = false) {
  const list = matching(category);
  const visible = category === "All" && !expanded ? list.slice(0, 4) : list;
  filters.forEach((btn, i) =>
    btn.setAttribute("aria-pressed", Object.keys(categories)[i] === category),
  );
  for (const { button } of entries) {
    button.hidden = true;
    button.classList.remove("unpaired");
  }
  visible.forEach(({ button }, i) => {
    button.hidden = false;
    if (animate && !motion.matches)
      button.animate(
        [
          { opacity: 0, translate: "0 8px" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 220, delay: Math.min(i, 4) * 32, fill: "backwards" },
      );
  });
  if (visible.length % 2) visible.at(-1).button.classList.add("unpaired");
  more.hidden = category !== "All";
  updateMoreLabel();
}
function updateMoreLabel() {
  more.setAttribute("aria-expanded", expanded);
  more.firstChild.textContent = expanded ? "Show fewer projects " : "Show more projects ";
}

let expansion;
let followFrame;
function stopExpansion() {
  cancelAnimationFrame(followFrame);
  expansion?.cancel();
  expansion = null;
  grid.classList.remove("resizing");
}
more.onclick = () => {
  const start = grid.getBoundingClientRect().height;
  const buttonY = more.getBoundingClientRect().top;
  stopExpansion();
  expanded = !expanded;
  if (expanded || motion.matches) renderWork();
  else updateMoreLabel();

  if (expanded) entries[4].button.focus({ preventScroll: true });
  if (motion.matches) {
    if (!expanded) more.scrollIntoView({ block: "center", behavior: "instant" });
    return;
  }

  // The first four cards stay in place in both the one- and two-column layouts.
  const bounds = grid.getBoundingClientRect();
  const end = expanded ? bounds.height :
    Math.max(...entries.slice(0, 4).map(({button}) => button.getBoundingClientRect().bottom)) - bounds.top;
  grid.classList.add("resizing");
  expansion = grid.animate([{ height: start + "px" }, { height: end + "px" }], {
    duration: 320, easing: "cubic-bezier(.25,.8,.25,1)", fill: "both"
  });
  // Follow the collapsing list instead of jumping past the next section.
  function followButton() {
    window.scrollBy({ top: more.getBoundingClientRect().top - buttonY, behavior: "instant" });
    followFrame = requestAnimationFrame(followButton);
  }
  if (!expanded) followButton();
  expansion.onfinish = () => {
    if (!expanded) {
      renderWork();
      followButton();
    }
    stopExpansion();
  };
};
renderWork();

const counter = $("#project-count");
const link = $("#details .visit");
const panel = $("#project-body");
const number = (n) => String(n).padStart(2, "0");
function showEntry(entry, direction = 0) {
  current = entry;
  const { name, file, color, metadata, story, url } = entry;
  $("#project").textContent = name;
  $("#details .meta").textContent = metadata;
  $("#details p").textContent = story;
  $("#project-role").textContent = roles[file] || "Website development";
  $("#project-highlights").textContent = highlights[file];
  // Request the full screenshot only when the visitor opens its project.
  const shot = new Image();
  shot.draggable = false;
  shot.decoding = "async";
  shot.fetchPriority = "high";
  shot.src = "media/" + file + ".webp";
  shot.alt = name + " website";
  const frame = $("#details .project-image");
  frame.replaceChildren(shot);
  frame.style.backgroundColor = color;
  link.hidden = !url;
  if (url) link.href = url;
  else link.removeAttribute("href");
  counter.textContent =
    number(collection.indexOf(entry) + 1) + " / " + number(collection.length);
  $("#project-group").textContent =
    collection === entries ? "All projects" : category;
  if (!dialog.open) dialog.showModal();
  panel.scrollTop = 0;
  if (direction && !motion.matches)
    panel.animate(
      [
        { opacity: 0.45, translate: direction * 14 + "px 0" },
        { opacity: 1, translate: "0 0" },
      ],
      { duration: 180 },
    );
}
function openProject(entry, fromHash = false) {
  const list = matching(category);
  collection = category === "All" || !list.includes(entry) ? entries : list;
  if (!fromHash) history.pushState({ project: true }, "", entry.hash);
  showEntry(entry);
}
function step(direction) {
  const i =
    (collection.indexOf(current) + direction + collection.length) %
    collection.length;
  history.replaceState(history.state, "", collection[i].hash);
  showEntry(collection[i], direction);
}
function syncProject() {
  const entry = entries.find((item) => item.hash === location.hash);
  if (entry) openProject(entry, true);
  else dialog.close();
}
function closeProject() {
  if (!dialog.open) return;
  dialog.close();
  if (history.state?.project) history.back();
  else {
    history.replaceState(null, "", "#work");
    $("#work").scrollIntoView({ behavior: "instant" });
  }
}
window.addEventListener("hashchange", syncProject);
syncProject();
$("#previous").onclick = () => step(-1);
$("#next").onclick = () => step(1);
$(".close").onclick = closeProject;
dialog.oncancel = (e) => {
  e.preventDefault();
  closeProject();
};
dialog.onclick = (e) => {
  if (e.target === dialog) closeProject();
};
dialog.onkeydown = (e) => {
  if (e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  }
};
let swipe;
panel.addEventListener(
  "touchstart",
  (e) => {
    swipe = e.touches.length === 1 ? e.touches[0] : null;
  },
  { passive: true },
);
panel.addEventListener("touchcancel", () => {
  swipe = null;
});
panel.addEventListener(
  "touchend",
  (e) => {
    if (!swipe) return;
    const dx = e.changedTouches[0].clientX - swipe.clientX;
    const dy = e.changedTouches[0].clientY - swipe.clientY;
    swipe = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6)
      step(dx < 0 ? 1 : -1);
  },
  { passive: true },
);

const root = document.documentElement;
const themeButton = $("#theme");
const favicon = $('link[rel="icon"]');
let iconTimer;
function updateBrand(animate) {
  const dark = root.dataset.theme === "dark";
  const colors = getComputedStyle(root);
  const ink = colors.getPropertyValue("--ink").trim();
  const blue = colors.getPropertyValue("--blue").trim();
  themeButton.setAttribute("aria-pressed", dark);
  $('meta[name="theme-color"]').content = colors.getPropertyValue("--bg").trim();
  clearTimeout(iconTimer);
  const radii = animate && !motion.matches ? [1, 3.5, 2.5] : [2.5];
  function frame() {
    const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="${dark ? "#181817" : "#faf9f6"}" rx="6"/><path fill="${ink}" fill-rule="evenodd" d="M0 26 14 6H25a7 7 0 0 1 0 14H21V26H16V22H8L5 26ZM11 18H16V11ZM21 16H24a3 3 0 0 0 0-6H21Z"/><circle fill="${blue}" cx="26" cy="24" r="${radii.shift()}"/></svg>`;
    favicon.href = "data:image/svg+xml," + encodeURIComponent(icon);
    if (radii.length) iconTimer = setTimeout(frame, 125);
  }
  frame();
}
updateBrand(false);
function switchTheme() {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.theme = root.dataset.theme;
  } catch {}
  updateBrand(true);
  draw();
}
themeButton.onclick = () => {
  if (document.startViewTransition && !motion.matches) {
    document.startViewTransition(switchTheme);
  } else switchTheme();
};

const technologies = $(".technologies");
function hideTechnology() {
  technologies.querySelector(".active")?.classList.remove("active");
}
technologies.querySelectorAll("button").forEach((button) => {
  const reset = () => button.classList.remove("dismissed");
  button.addEventListener("pointerenter", reset);
  button.addEventListener("focus", reset);
  button.addEventListener("blur", hideTechnology);
  button.addEventListener("click", () => {
    const open = !button.classList.contains("active");
    hideTechnology();
    button.classList.toggle("active", open);
    button.classList.toggle("dismissed", !open);
  });
  button.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") hideTechnology();
  });
});
document.addEventListener("pointerdown", (event) => {
  if (!technologies.contains(event.target)) hideTechnology();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideTechnology();
    technologies.querySelectorAll("button:is(:hover, :focus-visible)").forEach(button => button.classList.add("dismissed"));
  }
});

// Keep the navigation in sync with scrolling, deep links and the expanded grid.
const header = $("header");
const mobileNav = matchMedia("(max-width: 760px)");
const sections = Array.from(header.querySelectorAll('nav a[href^="#"]'), link => ({
  link,
  section: $(link.hash),
}));
let previousY = window.scrollY;
let currentLink;

const progress = $(".reading-progress");
function updateHeader() {
  const maxY = document.documentElement.scrollHeight - innerHeight;
  const y = Math.max(0, Math.min(scrollY, maxY));
  progress.style.transform = `scaleX(${maxY > 0 ? y / maxY : 0})`;
  const active = sections.findLast(({ section }) =>
    section.getBoundingClientRect().top <= Math.max(84, innerHeight * 0.22) &&
    section.getBoundingClientRect().bottom > Math.max(84, innerHeight * 0.22)
  )?.link;

  if (active !== currentLink) {
    currentLink?.removeAttribute("aria-current");
    active?.setAttribute("aria-current", "location");
    currentLink = active;
  }
  header.classList.toggle("compact", y >= 80);
  if (!mobileNav.matches || y < 140) {
    header.classList.remove("retracted");
  } else if (Math.abs(y - previousY) >= 5) {
    header.classList.toggle("retracted", y > previousY);
  } else {
    return;
  }
  previousY = y;
}
window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", updateHeader);
window.addEventListener("pageshow", updateHeader);
new ResizeObserver(updateHeader).observe($("main"));
updateHeader();

$("#aviation-work").addEventListener("click",()=>{
 const aviation=filters[Object.keys(categories).indexOf("Aviation")];
 aviation.click();
 aviation.focus({preventScroll:true});
 $("#work").scrollIntoView({behavior:motion.matches?"instant":"smooth"});
});

// Keep the full navigation in reach on compact screens.
const menuToggle = $("#menu-toggle");
const sectionLinks = $("#section-links");
const narrowHeader = matchMedia("(max-width: 580px)");
function setNavigation(open) {
  menuToggle.hidden = !narrowHeader.matches;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  sectionLinks.hidden = narrowHeader.matches && !open;
}
menuToggle.onclick = () => setNavigation(sectionLinks.hidden);
narrowHeader.addEventListener("change", () => setNavigation(false));
document.addEventListener("click", (e) => {
  if (narrowHeader.matches && !menuToggle.contains(e.target))
    setNavigation(false);
});
document.addEventListener("keydown", (e) => {
  if (
    e.key === "Escape" &&
    menuToggle.getAttribute("aria-expanded") === "true"
  ) {
    setNavigation(false);
    menuToggle.focus();
  }
});
document.addEventListener("focusin", (e) => {
  if (
    narrowHeader.matches &&
    e.target !== menuToggle &&
    !sectionLinks.contains(e.target)
  )
    setNavigation(false);
});
setNavigation(false);
