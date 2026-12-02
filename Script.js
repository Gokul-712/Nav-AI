// ===================================================
//  Nav AI — Script.js
//  Renders all categories and tools from data.js
// ===================================================

const container = document.getElementById("categories-container");

// Build all category sections
CATEGORIES.forEach((cat, index) => {
  const tools = getTopTools(cat.id);
  if (tools.length === 0) return;

  // ── Section wrapper
  const section = document.createElement("div");
  section.className = "category-section";
  section.id = `cat-${cat.id}`;

  // ── Category heading
  section.innerHTML = `
    <div class="category-heading">
      <div class="category-number">${index + 1}</div>
      <h2 class="category-title">${cat.label}</h2>
    </div>
  `;

  // ── Top 4 tool grid
  const grid = document.createElement("div");
  grid.className = "tool-grid";

  tools.forEach(tool => {
    grid.appendChild(buildToolCard(tool));
  });

  section.appendChild(grid);
  container.appendChild(section);
    const more = getMoreTools(cat.id);
  if (more.length) {
    const extra = document.createElement("div");
    extra.className = "tool-grid extra-row";
    more.forEach(t => extra.appendChild(buildToolCard(t)));

    const btn = document.createElement("button");
    btn.className = "view-more-btn";
    btn.innerHTML = `<span class="label">View more</span> <span class="chevron">⌄</span>`;
    btn.addEventListener("click", () => {
      const open = extra.classList.toggle("expanded");
      btn.classList.toggle("is-expanded", open);
      btn.querySelector(".label").textContent = open ? "View less" : "View more";
    });

    section.appendChild(extra);
    section.appendChild(btn);
  }
});

// Build a single tool card
function buildToolCard(tool) {
  const a = document.createElement("a");
  a.className = "tool-card";
  a.href = getToolLink(tool);
  a.target = getToolLinkTarget(tool);
  if (a.target === "_blank") a.rel = "noopener noreferrer";

  // Logo
  const logoWrap = document.createElement("div");
  logoWrap.className = "tool-logo";

  const img = document.createElement("img");
  img.className = "tool-logo-img";
  img.src = tool.logo;
  img.alt = tool.name;
  img.loading = "lazy";

  // Fallback — show first letter if logo fails
  img.onerror = function () {
    logoWrap.classList.add("tool-logo--fallback");
    logoWrap.innerHTML = `<span style="font-size:22px;font-weight:700;color:var(--accent-2);z-index:1;position:relative">${tool.name.charAt(0)}</span>`;
  };

  logoWrap.appendChild(img);

  // Name + company
  const name = document.createElement("div");
  name.className = "tool-name";
  name.textContent = tool.name;

  const owner = document.createElement("div");
  owner.className = "tool-owner";
  owner.textContent = tool.company;

  a.appendChild(logoWrap);
  a.appendChild(name);
  a.appendChild(owner);

  return a;
}

// ── Sidebar navigation
document.querySelectorAll(".nav-item[data-href]").forEach(item => {
  item.addEventListener("click", () => {
    window.location.href = item.dataset.href;
  });
});