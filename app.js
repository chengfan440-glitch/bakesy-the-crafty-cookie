/* The Crafty Cookie — Mount Nebo, by the Inch.
   Enhances the photo index + hero switching + lightbox.
   Works without JavaScript for core content: all products, prices and
   Bakesy links are in the static HTML. */
(function () {
  "use strict";
  var dataEl = document.getElementById("site-data");
  if (!dataEl) return;
  var DATA = JSON.parse(dataEl.textContent);
  var products = DATA.products || {};

  function $(id) { return document.getElementById(id); }

  /* ---------- hero + viewer switching ---------- */
  var heroImg = $("heroImg"), heroNum = $("heroNum"), heroName = $("heroName"),
      heroPrice = $("heroPrice"), heroLink = $("heroLink");
  var viewerImg = $("viewerImg"), viewerCredit = $("viewerCredit"),
      viewerKicker = $("viewerKicker"), viewerName = $("viewerName"),
      viewerPrice = $("viewerPrice"), viewerLink = $("viewerLink");
  var currentAsset = "P01";

  function showProduct(assetId, num) {
    var p = products[assetId];
    if (!p) return;
    currentAsset = assetId;
    if (heroImg) {
      heroImg.src = p.img1440;
      heroImg.srcset = p.srcset;
      heroImg.alt = p.name + " — real product photo from The Crafty Cookie on Bakesy";
    }
    if (heroNum) heroNum.textContent = (num || "01") + " / 05";
    if (heroName) heroName.textContent = p.name.toUpperCase();
    if (heroPrice) heroPrice.textContent = p.price;
    if (heroLink) heroLink.href = p.page;
    if (viewerImg) {
      viewerImg.src = p.img1440;
      viewerImg.srcset = p.srcset;
      viewerImg.alt = p.name + " — full real product photo";
    }
    if (viewerCredit) {
      viewerCredit.innerHTML = "Photo " + assetId.replace("P", "") +
        " · The Crafty Cookie · <a href=\"" + p.page +
        "\" target=\"_blank\" rel=\"noopener noreferrer\">Source: Bakesy ↗</a>";
    }
    if (viewerKicker) viewerKicker.textContent = "Detail " + (num || "01") + " · " + shortName(p.name);
    if (viewerName) viewerName.textContent = p.name;
    if (viewerPrice) viewerPrice.textContent = p.price;
    if (viewerLink) viewerLink.href = p.page;
    document.querySelectorAll(".index-card").forEach(function (card) {
      card.setAttribute("aria-pressed", card.dataset.asset === assetId ? "true" : "false");
    });
  }

  function shortName(name) {
    return name.replace(/16 Inch.*$/i, "").replace(/\(.*\)/g, "").trim() || name;
  }

  document.querySelectorAll(".index-card").forEach(function (card) {
    card.addEventListener("click", function () {
      showProduct(card.dataset.asset, card.dataset.num);
      var viewer = document.getElementById("viewer");
      if (viewer && window.matchMedia("(max-width: 900px)").matches) {
        viewer.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  document.querySelectorAll(".hero-thumb").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = DATA.index.find(function (i) { return i.asset === btn.dataset.asset; });
      showProduct(btn.dataset.asset, idx ? String(idx.num).padStart(2, "0") : "01");
    });
  });

  document.querySelectorAll(".menu-photo").forEach(function (a) {
    a.addEventListener("click", function () {
      var idx = DATA.index.find(function (i) { return i.asset === a.dataset.asset; });
      if (idx) showProduct(a.dataset.asset, String(idx.num).padStart(2, "0"));
    });
  });

  /* ---------- lightbox ---------- */
  var lightbox = $("lightbox"), lightboxImg = $("lightboxImg"),
      lightboxCap = $("lightboxCap"), lightboxClose = $("lightboxClose"),
      viewerOpen = $("viewerOpen"), lastFocus = null;

  function openLightbox() {
    var p = products[currentAsset];
    if (!p || !lightbox) return;
    lastFocus = document.activeElement;
    lightboxImg.src = p.img1440;
    lightboxImg.alt = p.name + " — full real product photo";
    lightboxCap.innerHTML = p.name + " · " + p.price +
      " · <a href=\"" + p.page + "\" target=\"_blank\" rel=\"noopener noreferrer\">Source: Bakesy ↗</a>";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (viewerOpen) viewerOpen.addEventListener("click", openLightbox);
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  /* init: mark first index card pressed */
  var first = document.querySelector('.index-card[data-asset="P01"]');
  if (first) first.setAttribute("aria-pressed", "true");
})();
