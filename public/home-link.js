// Local files need explicit filenames. The hosted portfolio uses clean paths.
if (location.protocol === "file:") {
  const root = new URL(".", document.currentScript.src);
  for (const link of document.querySelectorAll('a[href^="/"]')) {
    const target = new URL("." + link.getAttribute("href"), root);
    target.pathname = target.pathname.replace(/\/?$/, "/index.html");
    link.href = target.href;
  }
} else {
  // Static hosting adds a trailing slash to directories. Keep old shared links usable.
  const path = location.pathname
    .replace(/\/index\.html$/, "/")
    .replace(/^\/(flowly|atlas|notifications)(?:\/|\.html)$/, "/$1");
  if (path !== location.pathname) {
    history.replaceState(history.state, "", path + location.search + location.hash);
  }
}

const typewriter = document.querySelector("[data-typewriter]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typewriter && !prefersReducedMotion) {
  const text = typewriter.dataset.typewriter || typewriter.textContent;
  let index = 0;
  typewriter.textContent = "";
  typewriter.classList.add("is-typing");

  const type = () => {
    typewriter.textContent = text.slice(0, index);
    index += 1;

    if (index <= text.length) {
      window.setTimeout(type, 34);
    } else {
      window.setTimeout(() => {
        typewriter.classList.remove("is-typing");
      }, 600);
    }
  };

  type();
}
