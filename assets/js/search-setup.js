let searchTheme = determineComputedTheme();
const ninjaKeys = document.querySelector("ninja-keys");

if (ninjaKeys) {
  if (searchTheme === "dark") {
    ninjaKeys.classList.add("dark");
  } else {
    ninjaKeys.classList.remove("dark");
  }

  // Keep modal clean until the user types a query, then show matching sections
  ninjaKeys.addEventListener("change", (event) => {
    const query = event && event.detail && typeof event.detail.search === "string" ? event.detail.search.trim() : "";
    if (query.length > 0) {
      ninjaKeys.data = window.__innovaiSearchData || [];
    } else {
      ninjaKeys.data = [];
    }
  });
}

const openSearchModal = () => {
  // collapse navbarNav if expanded on mobile
  const $navbarNav = $("#navbarNav");
  if ($navbarNav.hasClass("show")) {
    $navbarNav.collapse("hide");
  }
  if (ninjaKeys) {
    ninjaKeys.data = [];
    ninjaKeys.open();
  }
};
