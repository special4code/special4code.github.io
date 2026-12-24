const $ = (selector) => document.querySelector(selector);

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
    "JetASAP connects travelers directly with private jet operators. I built the public website and the web app where travelers could compare charter options and look for empty-leg flights. I also helped design the database and build the API behind the app.",
  ],
  [
    "Choovie Rentals",
    "choovie",
    "Subscription platform",
    2023,
    "#e8b59a",
    "Choovie is a movie rental service for people who still like to watch films on disc. I built the subscription site where members browse the catalog and line up the movies they want to watch next. Their picks arrive by mail on Blu-ray or 4K UHD.",
  ],
  [
    "Mihano Momosa",
    "mihano",
    "E-commerce",
    2020,
    "#d7cfc0",
    "For Serbian fashion label Mihano Momosa, I built an online store around the collection photography. Visitors can explore a collection, take a closer look at individual pieces and buy them on the site. I handled the product catalog and integrated the payment gateway.",
  ],
  [
    "Keramika Jovanović",
    "kj",
    "Web and mobile development",
    2026,
    "#afc5b4",
    "I worked on the Keramika Jovanović website, web app and mobile app. On the site, customers can start with photos of finished bathrooms or go straight to the catalog to compare tiles, taps and shower enclosures before visiting a showroom.",
  ],
  [
    "Sparrow Jets",
    "sparrow_jets",
    "Web and mobile development",
    2023,
    "#d2c6b7",
    "Sparrow Jets arranges private flights. Alongside the public website, I built web and mobile apps for three groups involved in a charter: the clients booking flights, the operators supplying aircraft and Sparrow’s management team.",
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
    "I built Leevi Health’s product website and a German-language blog for parents. The homepage leads with the newest article. Parents looking for advice on feeding, child development or safety at home can browse by topic or search the archive directly.",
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
    "Event organizers can watch Blaze on stage, browse her keynote topics and check availability. The site also tells the story of her years flying F-16s.",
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
    "I built the careers page for Breeze Airways. Pilots, flight attendants and tech staff can explore their teams and go straight to open positions.",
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
    "I built the online home of Luxury Guide USA. Readers can explore South Florida neighborhoods, browse interiors and find local designers in the magazine’s directory.",
    "https://luxuryguideusa.com/",
  ],
];
const aviationProjects = new Set([
  "merryl", "ffg", "lilo", "theresa", "blaze", "ld", "shaesta",
  "irisjets", "sparrow_jets", "jetasap", "breeze", "aero",
]);
const dialog = $("#details");
projects.sort(([, , , yearA], [, , , yearB]) => yearB - yearA);
projects.forEach(([name, file, role, year, color, story, url], i) => {
  const button = document.createElement("button");
  button.className = "card";
  button.hidden = i >= 4;
  button.setAttribute("aria-haspopup", "dialog");
  const metadata = [role, aviationProjects.has(file) && "Aviation", year].filter(Boolean).join(" · ");
  button.innerHTML = `<span class="frame" style="--color:${color}"><img src="media/thumbs/${file}.webp" decoding="async" loading="lazy" alt=""></span><span class="label">${name}<svg><use href="#arrow"/></svg></span><small>${metadata}</small>`;
  button.onclick = () => {
    $("#project").textContent = name;
    $("#details small").textContent = metadata;
    $("#details p").textContent = story;
    $("#details img").src = "media/" + file + ".webp";
    $("#details img").alt = name + " website";
    const link = $("#details .visit");
    link.hidden = !url;
    if (url) link.href = url;
    else link.removeAttribute("href");
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  $(".grid").append(button);
});
$(".close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  const box = dialog.getBoundingClientRect();
  if (
    e.clientX < box.left ||
    e.clientX > box.right ||
    e.clientY < box.top ||
    e.clientY > box.bottom
  )
    dialog.close();
};
$(".more").onclick = function () {
  const expand = this.getAttribute("aria-expanded") === "false";
  this.setAttribute("aria-expanded", String(expand));
  this.innerHTML = expand
    ? "Show fewer projects <b>−</b>"
    : "Show more projects <b>+</b>";
  document
    .querySelectorAll(".card:nth-child(n+5)")
    .forEach((card) => (card.hidden = !expand));
  if (expand) $(".card:nth-child(5)").focus({ preventScroll: true });
  else this.scrollIntoView({ block: "center" });
};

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
