/* Shared reusable UI components. Every section is built from these. */
(function () {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const extAttrs = (ext) => (ext ? ' target="_blank" rel="noopener noreferrer"' : "");

  const UI = {
    esc,
    sectionHeader: ({ index, title, intro, id }) => `
      <header class="section-header">
        <span class="section-header__index" aria-hidden="true">${esc(index)}</span>
        <h2 class="section-header__title" id="${esc(id)}-title">${esc(title)}</h2>
        ${intro ? `<p class="section-header__intro">${esc(intro)}</p>` : ""}
      </header>`,

    // variant: primary | gold | ghost-light | "" ; icon: key of window.Icons (placed before label)
    button: ({ label, href, variant = "", external, attrs = "", icon, size = "" }) =>
      `<a class="btn ${variant ? "btn--" + variant : ""} ${size ? "btn--" + size : ""}" href="${esc(href)}"${extAttrs(external)} ${attrs}>${icon && window.Icons ? window.Icons[icon] : ""}${esc(label)}</a>`,

    field: ({ id, label, type = "text", textarea, autocomplete = "off", inputmode = "" }) => `
      <div class="field" data-field="${esc(id)}">
        <label for="${esc(id)}">${esc(label)}</label>
        ${textarea
          ? `<textarea id="${esc(id)}" name="${esc(id)}" required aria-describedby="${esc(id)}-err"></textarea>`
          : `<input id="${esc(id)}" name="${esc(id)}" type="${type}" ${inputmode ? `inputmode="${inputmode}"` : ""} autocomplete="${autocomplete}" required aria-describedby="${esc(id)}-err">`}
        <span class="field__error" id="${esc(id)}-err" role="alert"></span>
      </div>`,
  };
  /* Lightbox: step through a set of images with keyboard, swipe or thumbnails.
     items: [{ src, thumb, w, h, title, caption }]  */
  UI.lightbox = (() => {
    let box, items = [], i = 0, heading = "", last = null, x0 = null;
    const icon = (k) => (window.Icons ? window.Icons[k] : "");
    const build = () => {
      box = document.createElement("div");
      box.className = "lightbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
      box.innerHTML = `
        <div class="lightbox__top"><span class="lightbox__heading"></span><span class="lightbox__count" aria-live="polite"></span>
          <button class="lightbox__btn lightbox__close" type="button" aria-label="Close">${icon("close")}</button></div>
        <div class="lightbox__stage">
          <button class="lightbox__btn lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous">${icon("prev")}</button>
          <figure class="lightbox__fig"><img alt=""><figcaption></figcaption></figure>
          <button class="lightbox__btn lightbox__nav lightbox__nav--next" type="button" aria-label="Next">${icon("next")}</button>
        </div>
        <div class="lightbox__thumbs" role="tablist" aria-label="Sketches"></div>`;
      document.body.appendChild(box);
      box.addEventListener("click", (e) => {
        if (e.target.closest(".lightbox__close") || e.target.classList.contains("lightbox__stage")) return api.close();
        if (e.target.closest(".lightbox__nav--prev")) return go(i - 1);
        if (e.target.closest(".lightbox__nav--next")) return go(i + 1);
        const t = e.target.closest("[data-i]"); if (t) go(+t.dataset.i);
      });
      box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      box.addEventListener("touchend", (e) => {
        if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      });
    };
    const go = (n) => {
      i = (n + items.length) % items.length;
      const it = items[i], img = box.querySelector(".lightbox__fig img"), fig = box.querySelector(".lightbox__fig");
      fig.classList.remove("is-in"); void fig.offsetWidth;
      img.src = it.src; img.alt = it.title + " — " + it.caption; img.width = it.w; img.height = it.h;
      box.querySelector("figcaption").innerHTML = `<strong>${esc(it.title)}</strong><span>${esc(it.caption)}</span>`;
      box.querySelector(".lightbox__count").textContent = (i + 1) + " / " + items.length;
      box.querySelectorAll(".lightbox__thumbs button").forEach((b, k) => { b.setAttribute("aria-selected", k === i); if (k === i) b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); });
      fig.classList.add("is-in");
      [i + 1, i - 1].forEach((k) => { const n2 = items[(k + items.length) % items.length]; if (n2) new Image().src = n2.src; });
    };
    const key = (e) => {
      if (e.key === "Escape") api.close();
      else if (e.key === "ArrowRight") go(i + 1);
      else if (e.key === "ArrowLeft") go(i - 1);
    };
    const api = {
      open(list, start = 0, title = "") {
        if (!box) build();
        items = list; heading = title; last = document.activeElement;
        box.querySelector(".lightbox__heading").textContent = title;
        box.querySelector(".lightbox__thumbs").innerHTML = items.map((it, k) => `<button type="button" role="tab" data-i="${k}" aria-label="${esc(it.title)}"><img src="${esc(it.thumb)}" alt="" width="64" height="48" loading="lazy" decoding="async"></button>`).join("");
        box.classList.add("is-open"); document.body.classList.add("lightbox-open");
        document.addEventListener("keydown", key);
        go(start); box.querySelector(".lightbox__close").focus();
      },
      close() {
        if (!box || !box.classList.contains("is-open")) return;
        box.classList.remove("is-open"); document.body.classList.remove("lightbox-open");
        document.removeEventListener("keydown", key);
        last && last.focus && last.focus();
      },
    };
    return api;
  })();
  window.UI = UI;
})();
