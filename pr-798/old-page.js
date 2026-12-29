// The site has two addresses, Base and Afterlight. Both are built from the pages below, so those must exist, but anyone who
// opens one directly goes to the address it belongs to. On a developer's own machine the pages open as they are.
(() => {
  if (window.top !== window || /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname)) return;
  const page = /\/(pilot|roam|shared|slice|silvia-ramp|blueprint|photos)(\.html)?$/.exec(location.pathname)?.[1];
  if (!page) return;
  const asked = new URLSearchParams(location.search);
  let to = "./afterlight";
  if (page === "roam" || page === "shared") for (const key of ["compare", "mode"]) asked.delete(key);
  else if (page !== "pilot") {
    to = "./base";
    for (const key of ["embedded", "pool", "preset", "variant"]) asked.delete(key);
    if (page === "blueprint" || page === "photos") asked.set("view", "map");
    else if (asked.get("view") !== "walk") asked.set("view", "overview");
  }
  location.replace(to + (asked.size ? "?" + asked : "") + location.hash);
})();
