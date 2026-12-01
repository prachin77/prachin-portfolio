try {
  if (
    window.sessionStorage.getItem("intro-seen") === "1" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    document.documentElement.dataset.introSeen = "1"
  }
} catch {}
