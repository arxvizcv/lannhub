// docs/javascripts/img-ratio.js
function markLandscapeImages() {
  const origPattern = /(\||#)orig$/i;

  document.querySelectorAll(".md-content__inner img").forEach((img) => {
    const rawAlt = (img.getAttribute("alt") || "").trim();
    const hasOrig = origPattern.test(rawAlt) || img.dataset.keepSize === "true";

    const apply = () => {
      if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;

      if (hasOrig) {
        img.classList.remove("img-landscape");
        img.classList.add("img-keep-size");
        if (origPattern.test(rawAlt)) {
          img.setAttribute("alt", rawAlt.replace(origPattern, "").trim());
        }
        return;
      }

      img.classList.remove("img-keep-size");
      img.classList.toggle("img-landscape", img.naturalWidth > img.naturalHeight);
    };

    if (img.complete) {
      apply();
    } else {
      img.addEventListener("load", apply, { once: true });
    }
  });
}

if (typeof document$ !== "undefined") {
  document$.subscribe(markLandscapeImages);
} else {
  document.addEventListener("DOMContentLoaded", markLandscapeImages);
}