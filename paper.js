(function () {
  // Start the entrance once the type is ready, so the letters arrive in
  // their own face; never wait more than a moment for it
  const root = document.documentElement;
  const ready = () => root.classList.add("is-ready");
  setTimeout(ready, 900);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ready);
  else ready();

  // The year in the footer
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // The sheets of paper sit at different depths. Moving a mouse or
  // trackpad across the page shifts them a few pixels each, as if the
  // stack were tilting toward you; they ease back flat when the pointer
  // leaves. Nothing moves on touch or with reduced motion.
  const sheets = Array.from(document.querySelectorAll(".sheet"));
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let nx = 0;
  let ny = 0;

  // Letters of the name thicken a touch as the cursor passes near them
  const letters = Array.from(document.querySelectorAll(".intro__name .ch"));
  let mx = -1e4;
  let my = -1e4;

  function weigh() {
    for (const letter of letters) {
      const box = letter.getBoundingClientRect();
      const d = Math.hypot(mx - (box.left + box.width / 2), my - (box.top + box.height / 2));
      const near = Math.max(0, 1 - d / 260);
      letter.style.fontWeight = near > 0 ? String(Math.round(600 + 160 * near * near)) : "";
    }
  }

  function apply() {
    frame = 0;
    weigh();
    for (const sheet of sheets) {
      const depth = Number(sheet.dataset.depth) || 10;
      sheet.style.setProperty("--px", `${(-nx * depth).toFixed(1)}px`);
      sheet.style.setProperty("--py", `${(-ny * depth * 0.6).toFixed(1)}px`);
    }
  }

  function settle() {
    nx = 0;
    ny = 0;
    mx = -1e4;
    my = -1e4;
    if (!frame) frame = requestAnimationFrame(apply);
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      if (!fine.matches || still.matches || event.pointerType === "touch") return;
      nx = (event.clientX / window.innerWidth) * 2 - 1;
      ny = (event.clientY / window.innerHeight) * 2 - 1;
      mx = event.clientX;
      my = event.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    },
    { passive: true },
  );
  // On a touch screen the stack answers the finger instead: slide a
  // finger across the glass and it tilts with you, and the letters under
  // it thicken; lift it and everything eases back. Listening to touches
  // (not pointers) keeps it working while the browser handles the gesture.
  let release = 0;

  function onTouch(event) {
    if (still.matches || event.touches.length !== 1) return;
    const touch = event.touches[0];
    clearTimeout(release);
    nx = ((touch.clientX / window.innerWidth) * 2 - 1) * 1.4;
    ny = ((touch.clientY / window.innerHeight) * 2 - 1) * 1.4;
    mx = touch.clientX;
    my = touch.clientY;
    if (!frame) frame = requestAnimationFrame(apply);
  }

  window.addEventListener("touchstart", onTouch, { passive: true });
  window.addEventListener("touchmove", onTouch, { passive: true });
  window.addEventListener(
    "touchend",
    () => {
      clearTimeout(release);
      release = setTimeout(settle, 450);
    },
    { passive: true },
  );
  window.addEventListener("touchcancel", settle, { passive: true });

  document.documentElement.addEventListener("pointerleave", settle);
  window.addEventListener("blur", settle);
  still.addEventListener?.("change", () => still.matches && settle());
})();
