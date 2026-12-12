// Each language has its own static page. Keep the selected section across languages.
function linkSections() {
  const section = window.location.hash.match(/^#(privacy|support|terms)(?:-en)?(?:-title)?$/);
  for (const link of document.querySelectorAll(".languages a[hreflang]")) {
    link.hash = section ? section[1] : "";
  }
}

linkSections();
window.addEventListener("hashchange", linkSections);

// The stores share this opt-in entry URL. A reader's explicit choice always wins.
if (document.documentElement.hasAttribute("data-language-entry")
    && new URLSearchParams(window.location.search).get("lang") === "auto"
    && /^(?:#(?:privacy|support|terms))?$/.test(window.location.hash)) {
  const destinations = new Map(
    Array.from(document.querySelectorAll(".languages a[hreflang]"), link => [link.hreflang, link.href])
  );
  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const preference of preferences) {
    if (!preference || !/^[a-z]{2,3}(?:-[a-z0-9]{1,8})*$/i.test(preference)) continue;
    const [language, ...parts] = preference.toLowerCase().split("-");
    if (language === "zh" && (parts.includes("hant")
        || (!parts.includes("hans") && parts.some(part => ["tw", "hk", "mo"].includes(part))))) continue;
    if (destinations.has(language)) {
      const target = new URL(destinations.get(language));
      target.hash = window.location.hash || "#privacy";
      window.location.replace(target.href);
      break;
    }
  }
}
