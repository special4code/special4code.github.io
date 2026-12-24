(() => {
  const palette = document.querySelector("#palette");
  const input = palette.querySelector("input");
  const results = palette.querySelector("#results");
  const trigger = document.querySelector("#commands");
  const shortcut = /Mac|iPhone|iPad/.test(navigator.platform)
    ? "⌘ K"
    : "Ctrl K";
  trigger.querySelector("kbd").textContent = shortcut;
  trigger.title = "Search projects and commands (" + shortcut + ")";
  const cards = [...document.querySelectorAll(".card")];
  const navigation = [
    ["Home", "top"],
    ["Selected work", "work"],
    ["Expertise", "expertise"],
    ["About me", "about"],
    ["What clients say", "testimonials"],
    ["Contact", "contact"],
  ].map(([name, id]) => ({
    name,
    type: "Go to",
    run: () => {
      const target = document.getElementById(id);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      location.hash = id;
    },
  }));
  const projectItems = cards.map((card) => ({
    name: card.querySelector(".label").textContent.trim(),
    type: card.querySelector("small").textContent,
    run: () => card.click(),
  }));
  let matches = [],
    index = 0;
  function select(i) {
    if (!matches.length) return;
    results.children[index]?.setAttribute("aria-selected", "false");
    index = (i + matches.length) % matches.length;
    const item = results.children[index];
    item.setAttribute("aria-selected", "true");
    input.setAttribute("aria-activedescendant", item.id);
    item.scrollIntoView({ block: "nearest", behavior: "instant" });
  }
  function execute(i) {
    if (!matches[i]) return;
    palette.close();
    matches[i].run();
  }
  const normalize = (text) =>
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/[“”"']/g, "");
  function filter() {
    const words = normalize(input.value).trim().split(/\s+/);
    const actions = [
      {
        name: "Get in touch",
        type: "Email",
        run: () => document.querySelector("[data-email]").click(),
      },
      {
        name: "Download CV",
        type: "PDF",
        run: () => document.querySelector("a[download]").click(),
      },
      {
        name:
          "Switch to " +
          (document.documentElement.dataset.theme === "dark"
            ? "light"
            : "dark") +
          " mode",
        type: "Theme",
        run: () => document.querySelector("#theme").click(),
      },
    ];
    matches = [...navigation, ...actions, ...projectItems].filter((item) =>
      words.every((word) =>
        normalize(item.name + " " + item.type).includes(word),
      ),
    );
    input.removeAttribute("aria-activedescendant");
    results.replaceChildren(
      ...matches.map((item, i) => {
        const option = document.createElement("div");
        option.id = "choice-" + i;
        option.setAttribute("role", "option");
        option.setAttribute("aria-selected", "false");
        const label = document.createElement("span"),
          type = document.createElement("small");
        label.textContent = item.name;
        type.textContent = item.type;
        option.append(label, type);
        option.onpointerdown = (e) => {
          if (e.pointerType === "mouse") e.preventDefault();
        };
        option.onclick = () => execute(i);
        return option;
      }),
    );
    results.scrollTop = 0;
    palette.querySelector("#empty").hidden = !!matches.length;
    select(0);
  }
  function toggle() {
    if (palette.open) {
      palette.close();
      return;
    }
    document.querySelector("#details").close();
    input.value = "";
    palette.showModal();
    filter();
    input.focus();
  }
  trigger.onclick = toggle;
  palette.querySelector("button").onclick = () => palette.close();
  palette.onclick = (e) => {
    if (e.target === palette) palette.close();
  };
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !e.altKey) {
      e.preventDefault();
      if (!e.repeat) toggle();
    }
  });
  input.oninput = filter;
  input.onkeydown = (e) => {
    if (e.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      select(index + (e.key === "ArrowDown" ? 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(index);
    }
  };
})();
