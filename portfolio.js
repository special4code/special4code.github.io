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
  $("time").textContent = clock.format(new Date());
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
const dialog = $("dialog");
projects.sort(([, , , yearA], [, , , yearB]) => yearB - yearA);
projects.forEach(([name, file, role, year, color, story, url], i) => {
  const button = document.createElement("button");
  button.className = "card";
  button.hidden = i >= 4;
  button.setAttribute("aria-haspopup", "dialog");
  const metadata = [role, aviationProjects.has(file) && "Aviation", year].filter(Boolean).join(" · ");
  button.innerHTML = `<span class="frame" style="--color:${color}"><img src="media/${file}.webp" loading="lazy" alt=""></span><span class="label">${name}<svg><use href="#arrow"/></svg></span><small>${metadata}</small>`;
  button.onclick = () => {
    $("#project").textContent = name;
    $("dialog small").textContent = metadata;
    $("dialog p").textContent = story;
    $("dialog img").src = "media/" + file + ".webp";
    $("dialog img").alt = name + " website";
    const link = $("dialog .visit");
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

// The glyphs share a local coordinate system centered on the canvas.
const canvas = $("canvas"),
  ctx = canvas.getContext("2d");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const glyphs = [
  new Path2D(
    "M-395 210 L-235 -210 H-92 L64 210 H-52 L-78 131 H-251 L-279 210 Z M-222 41 H-107 L-163 -123 Z M64 210 V-210 H240 C450 -210 450 85 242 85 H174 V210 Z M174 -116 V-9 H235 C310 -9 310 -116 235 -116 Z",
  ),
  new Path2D(
    "M-172 -174 L-395 -36 V36 L-172 174 V64 L-291 0 L-172 -64 Z M-125 235 L35 -235 H131 L-29 235 Z M172 -174 L395 -36 V36 L172 174 V64 L291 0 L172 -64 Z",
  ),
  new Path2D(
    "M-355 211 L-188 -211 H-30 L140 211 H15 L-15 127 H-206 L-236 211 Z M-173 31 H-49 L-111 -123 Z M100 -211 H248 C466 -211 466 81 248 81 H211 L177 -12 H242 C315 -12 315 -118 242 -118 H135 Z",
  ),
];
let choice = 0,
  x = 0,
  y = 0,
  tx = 0,
  ty = 0,
  frame = 0,
  hover = false,
  phase = 0;
function draw() {
  const css = getComputedStyle(canvas);
  const ink = css.getPropertyValue("--blue"),
    paper = css.getPropertyValue("--bg");
  ctx.clearRect(0, 0, 1100, 1000);
  ctx.save();
  ctx.translate(550 + 18 * x, 500 + 15 * y + 8 * phase);
  ctx.rotate(-0.28 + 0.09 * x + 0.038 * phase);
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  function orbit(front) {
    ctx.save();
    ctx.rotate(-0.32 + 0.13 * y);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      532,
      158 + 45 * y,
      0,
      front ? 0 : Math.PI,
      front ? Math.PI : 2 * Math.PI,
    );
    ctx.stroke();
    const a = (front ? 0.18 : 1.22) * Math.PI + phase * 0.48 + x * 0.35;
    ctx.beginPath();
    ctx.arc(
      532 * Math.cos(a),
      (158 + 45 * y) * Math.sin(a),
      front ? 15 : 10,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.restore();
  }
  orbit(false);
  // Slice the monogram in depth, changing projection with pointer position.
  const shape = glyphs[choice];
  ctx.save();
  ctx.transform(
    0.96 - 0.06 * x,
    -0.06 + 0.08 * y,
    -0.24 + 0.08 * x,
    1 - 0.06 * y,
    0,
    0,
  );
  const dx = 106 - 54 * x,
    dy = 148 - 54 * y + 12 * phase;
  ctx.lineJoin = "round";
  for (let i = 30; i >= 0; i--) {
    const z = i / 30 - 0.5;
    ctx.save();
    ctx.translate(z * dx, z * dy);
    ctx.fillStyle = paper;
    ctx.fill(shape, "evenodd");
    ctx.lineWidth = i ? 2.35 : 4;
    ctx.stroke(shape);
    if (!i) {
      ctx.clip(shape, "evenodd");
      ctx.lineWidth = 1.65;
      ctx.beginPath();
      for (let k = -700; k < 700; k += 10) {
        ctx.moveTo(k - 140, 250);
        ctx.lineTo(k + 140, -250);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
  orbit(true);
  for (const [sx, sy, r] of [
    [-323, -349, 37],
    [256, 362, 26],
    [-247, -376, 10],
  ]) {
    ctx.save();
    ctx.translate(sx - 22 * x, sy - 22 * y);
    ctx.rotate(0.3 + 0.5 * phase);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    for (let i = 0; i < 4; i++) {
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.rotate(Math.PI / 2);
    }
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
let last = 0,
  elapsed = 0;
function animate(now) {
  const dt = Math.min(50, now - last);
  last = now;
  if (motion.matches) {
    x = y = tx = ty = phase = 0;
    hover = false;
  }
  const ease = 1 - Math.exp(-dt / 105);
  x += (tx - x) * ease;
  y += (ty - y) * ease;
  elapsed = hover ? elapsed + dt * 0.001 : 0;
  phase += (Math.sin(elapsed * 1.6) - phase) * ease;
  draw();
  frame =
    hover || Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(phase) > 0.002
      ? requestAnimationFrame(animate)
      : 0;
}
function point(e) {
  if (motion.matches) return;
  const rect = canvas.getBoundingClientRect();
  tx = (2 * (e.clientX - rect.left)) / rect.width - 1;
  ty = (2 * (e.clientY - rect.top)) / rect.height - 1;
  hover = true;
  if (!frame) frame = requestAnimationFrame(animate);
}
function release() {
  tx = ty = 0;
  hover = false;
}
canvas.onpointerenter = canvas.onpointermove = point;
canvas.onpointerleave = canvas.onpointercancel = release;
canvas.onpointerup = (e) => {
  if (e.pointerType !== "mouse") release();
};
window.addEventListener("blur", release);
draw();
$("#shuffle").onclick = () => {
  choice = (choice + 1) % glyphs.length;
  draw();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    canvas.animate(
      [
        { opacity: 0.3, scale: 0.9 },
        { opacity: 1, scale: 1 },
      ],
      { duration: 350, easing: "ease-out" },
    );
};
const root = document.documentElement;
$("#theme").setAttribute("aria-pressed", root.dataset.theme === "dark");
$("#theme").onclick = function () {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  this.setAttribute("aria-pressed", root.dataset.theme === "dark");
  try {
    localStorage.theme = root.dataset.theme;
  } catch {}
  draw();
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
