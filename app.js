/* Logique du site — lit tout depuis window.SITE_CONFIG (config.js). */
(function () {
  "use strict";
  var C = window.SITE_CONFIG;

  /* ---------- Calculs (purs, testables) ---------- */
  function roundTo(n, step) { return Math.round(n / step) * step; }

  function compute(cfg, sel) {
    var size = cfg.vehicleSizes.find(function (s) { return s.id === sel.size; });
    var service = cfg.services.find(function (s) { return s.id === sel.service; });
    var opts = cfg.options.filter(function (o) { return sel.options.indexOf(o.id) !== -1; });
    if (!size || !service) return null;

    var base = service.basePrice * size.priceMultiplier;
    var total = base + opts.reduce(function (a, o) { return a + o.price; }, 0);
    var minutes = service.durationMin * size.durationFactor +
                  opts.reduce(function (a, o) { return a + o.durationMin; }, 0);
    var p = cfg.rangePercent / 100;
    return {
      size: size, service: service, options: opts,
      total: total,
      min: roundTo(total * (1 - p), cfg.roundTo),
      max: roundTo(total * (1 + p), cfg.roundTo),
      minutes: Math.round(minutes / 15) * 15
    };
  }

  function fmtPrice(n, cfg) { return n.toLocaleString("fr-FR") + "\u00a0" + cfg.currency; }

  function fmtDuration(min) {
    var h = Math.floor(min / 60), m = min % 60;
    var txt = h ? h + "\u00a0h" + (m ? "\u00a0" + String(m).padStart(2, "0") : "") : m + "\u00a0min";
    if (min >= 600) txt += " (≈\u00a0" + Math.ceil(min / 480) + "\u00a0jours)";
    return "≈\u00a0" + txt;
  }

  function buildWhatsAppUrl(cfg, r) {
    var lines = [
      "Bonjour " + cfg.businessName + ", je souhaite un devis :",
      "",
      "• Véhicule : " + r.size.label,
      "• Prestation : " + r.service.label,
      "• Options : " + (r.options.length ? r.options.map(function (o) { return o.label; }).join(", ") : "aucune"),
      "• Fourchette estimée : " + fmtPrice(r.min, cfg) + " – " + fmtPrice(r.max, cfg),
      "• Durée estimée : " + fmtDuration(r.minutes),
      "",
      "Pouvez-vous me confirmer le tarif et vos disponibilités ?"
    ];
    var number = String(cfg.whatsappNumber).replace(/\D/g, "");
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  // Export pour tests Node (sans effet dans le navigateur)
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { compute: compute, buildWhatsAppUrl: buildWhatsAppUrl, fmtDuration: fmtDuration, fmtPrice: fmtPrice };
  }
  if (typeof document === "undefined") return;

  /* ---------- Rendu ---------- */
  var ICONS = {
    drop:   '<path d="M12 3s6 6.2 6 10.5A6 6 0 0 1 6 13.500C6 9.200 12 3 12 3z"/>',
    spark:  '<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"/>',
    shield: '<path d="M12 3l8 3v6c0 4.500-3.400 8-8 9-4.600-1-8-4.500-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',
    wheel:  '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.500"/><path d="M3.200 10.500 9.500 12M20.800 10.500 14.500 12M12 14.500V21"/>',
    flask:  '<path d="M9 3h6M10 3v6L4.500 18a2 2 0 0 0 1.800 3h11.400a2 2 0 0 0 1.800-3L14 9V3"/><path d="M7.500 14h9"/>',
    lock:   '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check:  '<circle cx="12" cy="12" r="9"/><path d="M8 12.500l2.800 2.800L16 9.500"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }
  var CHECK = '<span class="check"><svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></span>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }
  function stars(n) { return '<span class="stars" aria-hidden="true">' + "★".repeat(n) + "</span>"; }

  function applyTheme() {
    var hex = String(C.accentColor || "#C9A24B").replace("#", "");
    if (hex.length === 3) hex = hex.split("").map(function (c) { return c + c; }).join("");
    if (!/^[0-9a-f]{6}$/i.test(hex)) hex = "C9A24B";
    var r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
    var lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    var root = document.documentElement.style;
    root.setProperty("--accent", "#" + hex);
    root.setProperty("--accent-rgb", r + ", " + g + ", " + b);
    root.setProperty("--on-accent", lum > 0.55 ? "#14110a" : "#ffffff");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", "#0f1012");
  }

  function renderStatic() {
    document.title = C.businessName + " — " + C.tagline + " à " + C.city;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", C.tagline + " à " + C.city + " : nettoyage premium, polissage, céramique. Estimez votre devis en 30 secondes.");
    ["brandName", "footBrand"].forEach(function (id) { $(id).textContent = C.businessName; });
    $("heroTitle").textContent = C.heroTitle;
    $("heroSubtitle").textContent = C.heroSubtitle;
    $("heroRating").innerHTML = stars(5) + "<span>" + esc(C.googleRating.toLocaleString("fr-FR")) + "/5 · " + esc(C.reviewCount) + " avis Google</span>";
    $("footAddress").textContent = C.address;
    $("footHours").innerHTML = C.hours.map(function (h) { return "<li><span>" + esc(h[0]) + "</span><span>" + esc(h[1]) + "</span></li>"; }).join("");
    var wa = "https://wa.me/" + String(C.whatsappNumber).replace(/\D/g, "");
    $("footWa").href = wa; $("footWa").textContent = "WhatsApp · +" + String(C.whatsappNumber).replace(/\D/g, "");
    $("footIg").href = "https://instagram.com/" + encodeURIComponent(C.instagramHandle);
    $("footIg").textContent = "Instagram · @" + C.instagramHandle;
    $("copy").textContent = "© " + new Date().getFullYear() + " " + C.businessName + " · " + C.city;

    $("reviews").innerHTML = C.reviews.map(function (r) {
      return '<article class="review">' + stars(r.stars) + "<p>« " + esc(r.text) + " »</p><footer><b>" + esc(r.name) + "</b> · " + esc(r.car) + "</footer></article>";
    }).join("");
    $("strengths").innerHTML = C.strengths.map(function (s) {
      return '<div class="strength">' + icon(s.icon) + "<h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div>";
    }).join("");
    $("faqList").innerHTML = C.faq.map(function (f) {
      return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("");
  }

  /* ---------- Estimateur ---------- */
  var state = { size: null, service: null, options: [] };

  function renderCards() {
    $("sizeCards").innerHTML = C.vehicleSizes.map(function (s) {
      return '<label class="card"><input type="radio" name="size" value="' + esc(s.id) + '"><span class="card__in"><span class="card__t">' + esc(s.label) + '</span><span class="card__d">' + esc(s.example) + "</span></span></label>";
    }).join("");
    $("serviceCards").innerHTML = C.services.map(function (s) {
      return '<label class="card"><input type="radio" name="service" value="' + esc(s.id) + '"><span class="card__in">' + icon(s.icon, "card__ico") +
        '<span><span class="card__t">' + esc(s.label) + '</span><span class="card__d">' + esc(s.description) + '</span></span><span class="card__p">dès ' + esc(fmtPrice(s.basePrice, C)) + "</span></span></label>";
    }).join("");
    $("optionCards").innerHTML = C.options.map(function (o) {
      return '<label class="card"><input type="checkbox" name="option" value="' + esc(o.id) + '"><span class="card__in">' + CHECK +
        '<span class="card__t">' + esc(o.label) + '</span><span class="card__p">+' + esc(fmtPrice(o.price, C)) + "</span></span></label>";
    }).join("");
  }

  function update() {
    var r = compute(C, state);
    var wa = $("waBtn");
    $("sumSize").textContent = r ? r.size.label : (state.size ? C.vehicleSizes.find(function (s) { return s.id === state.size; }).label : "—");
    $("sumService").textContent = r ? r.service.label : (state.service ? C.services.find(function (s) { return s.id === state.service; }).label : "—");
    var opts = C.options.filter(function (o) { return state.options.indexOf(o.id) !== -1; });
    $("sumOptions").textContent = opts.length ? opts.map(function (o) { return o.label; }).join(", ") : "Aucune";
    if (!r) {
      $("sumPrice").textContent = "—";
      $("sumDuration").textContent = "—";
      wa.setAttribute("aria-disabled", "true"); wa.removeAttribute("href"); wa.tabIndex = -1;
      $("waHint").textContent = "Choisissez un véhicule et une prestation pour continuer.";
      return;
    }
    $("sumPrice").textContent = fmtPrice(r.min, C) + " – " + fmtPrice(r.max, C);
    $("sumDuration").textContent = fmtDuration(r.minutes);
    wa.href = buildWhatsAppUrl(C, r);
    wa.setAttribute("aria-disabled", "false"); wa.tabIndex = 0;
    $("waHint").textContent = "Votre message sera pré-rempli, il ne reste qu'à l'envoyer.";
  }

  function bind() {
    document.querySelector(".est").addEventListener("change", function (e) {
      var t = e.target;
      if (t.name === "size") state.size = t.value;
      else if (t.name === "service") state.service = t.value;
      else if (t.name === "option") {
        state.options = Array.prototype.map.call(document.querySelectorAll('input[name="option"]:checked'), function (i) { return i.value; });
      }
      update();
    });
  }

  applyTheme();
  renderStatic();
  renderCards();
  bind();
  update();
})();
