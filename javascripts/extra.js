
// =====================================================
// 1. 图片横向比例判断
// =====================================================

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
      img.classList.toggle(
        "img-landscape",
        img.naturalWidth > img.naturalHeight
      );
    };

    if (img.complete) {
      apply();
    } else {
      img.addEventListener("load", apply, { once: true });
    }
  });
}


// =====================================================
// 2. 百度统计
// =====================================================

(function () {
  var _hmt = window._hmt || (window._hmt = []);

  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?8256c507fdbbe17f57d087f9e189b987";

  var s = document.getElementsByTagName("script")[0];
  s.parentNode.insertBefore(hm, s);
})();


// =====================================================
// 3. Zensical 页面初始化
// =====================================================

if (typeof document$ !== "undefined") {
  document$.subscribe(markLandscapeImages);
} else {
  document.addEventListener("DOMContentLoaded", markLandscapeImages);
}


