(() => {
  const avatar = document.querySelector(".profile__avatar-wrap");
  if (!avatar || !avatar.animate) return;

  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

  function snow() {
    if (!motion.matches || avatar.querySelector(".avatar-snow")) return;

    // Stagger the two sides of the portrait, leaving the face and name clear.
    for (let i = 0; i < 18; i++) {
      const flake = document.createElement("span");
      flake.className = "avatar-snow";
      flake.setAttribute("aria-hidden", "true");
      const size = 2 + Math.random() * 2.4;
      flake.style.width = flake.style.height = size + "px";
      const x = (i % 2 ? 40 : -10) + Math.random() * 14;
      const y = -15 + Math.random() * 13;
      const sway = (i % 3 ? 1 : -1) * (2 + Math.random() * 3);
      const end = 53 + Math.random() * 8;
      avatar.append(flake);
      const fall = flake.animate([
        { transform: `translate(${x}px, ${y}px)`, opacity: 0 },
        { transform: `translate(${x + sway}px, 9px)`, opacity: 1, offset: 0.26 },
        { transform: `translate(${x - sway / 2}px, 35px)`, opacity: 0.95, offset: 0.69 },
        { transform: `translate(${x + sway}px, ${end}px)`, opacity: 0 }
      ], { duration: 1350 + Math.random() * 700, delay: i * 70 });
      fall.onfinish = fall.oncancel = () => flake.remove();
    }
  }

  avatar.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "touch") snow();
  });
  avatar.addEventListener("focus", () => {
    if (avatar.matches(":focus-visible")) snow();
  });
})();
