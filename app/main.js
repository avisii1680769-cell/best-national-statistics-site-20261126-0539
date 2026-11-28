import { homeView, populationView, economyView, labourView, pricesView, tradeView, healthView, regionsView, methodView, notFoundView } from "./views.js";

const view = document.getElementById("view");
let populationMode = "trend";
let economyMode = "nominal";

function routeFromHash() {
  const hash = window.location.hash || "#/";
  return hash.replace(/^#\/?/, "").split("?")[0];
}

function setActiveNav(route) {
  document.querySelectorAll(".mainnav a").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === route);
  });
}

function render() {
  const route = routeFromHash();
  setActiveNav(route);
  if (route === "") {
    view.innerHTML = homeView();
    document.title = "Nippon Numbers — Japan National Statistics Atlas";
  } else if (route === "population") {
    view.innerHTML = populationView(populationMode);
    document.title = "Population — Nippon Numbers";
  } else if (route === "economy") {
    view.innerHTML = economyView(economyMode);
    document.title = "Economy — Nippon Numbers";
  } else if (route === "labour") {
    view.innerHTML = labourView();
    document.title = "Labour — Nippon Numbers";
  } else if (route === "prices") {
    view.innerHTML = pricesView();
    document.title = "Prices — Nippon Numbers";
  } else if (route === "trade") {
    view.innerHTML = tradeView();
    document.title = "Trade — Nippon Numbers";
  } else if (route === "health") {
    view.innerHTML = healthView();
    document.title = "Health — Nippon Numbers";
  } else if (route === "regions") {
    view.innerHTML = regionsView();
    document.title = "Regions — Nippon Numbers";
  } else if (route === "method") {
    view.innerHTML = methodView();
    document.title = "Method and sources — Nippon Numbers";
  } else {
    view.innerHTML = notFoundView();
    document.title = "Not found — Nippon Numbers";
  }
  window.scrollTo(0, 0);
}

function sortRegionsTable(key, direction) {
  const table = document.getElementById("regions-table");
  if (!table) return;
  const body = table.querySelector("tbody");
  const rows = Array.from(body.querySelectorAll("tr"));
  rows.sort((a, b) => {
    const cells = (row) => row.querySelectorAll("td");
    if (key === "name") {
      return direction * cells(a)[0].textContent.localeCompare(cells(b)[0].textContent);
    }
    const index = key === "population" ? 1 : key === "gdpShare" ? 2 : 3;
    const parse = (text) => parseFloat(text.replace(/,/g, ""));
    return direction * (parse(cells(a)[index].textContent) - parse(cells(b)[index].textContent));
  });
  rows.forEach((row) => body.appendChild(row));
}

let sortState = { key: "population", direction: -1 };

view.addEventListener("click", (event) => {
  const modeButton = event.target.closest("[data-population-mode]");
  if (modeButton) {
    populationMode = modeButton.dataset.populationMode;
    render();
    return;
  }
  const economyButton = event.target.closest("[data-economy-mode]");
  if (economyButton) {
    economyMode = economyButton.dataset.economyMode;
    render();
    return;
  }
  const sortButton = event.target.closest("[data-sort]");
  if (sortButton) {
    const key = sortButton.dataset.sort;
    if (sortState.key === key) {
      sortState.direction = -sortState.direction;
    } else {
      sortState = { key, direction: key === "name" ? 1 : -1 };
    }
    sortRegionsTable(key, sortState.direction);
  }
});

view.addEventListener("input", (event) => {
  if (event.target.id !== "region-search") return;
  const query = event.target.value.trim().toLowerCase();
  const rows = view.querySelectorAll("#regions-table tbody tr");
  let shown = 0;
  rows.forEach((row) => {
    const match = row.dataset.name.includes(query);
    row.style.display = match ? "" : "none";
    if (match) shown += 1;
  });
  const count = document.getElementById("regions-count");
  if (count) count.textContent = `Showing ${shown} of 12 prefectures. Tap a column heading to sort.`;
});

window.addEventListener("hashchange", render);
render();
