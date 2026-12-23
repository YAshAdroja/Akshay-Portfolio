/* Renders every section from window.SITE using shared UI components. */
(function () {
  const S = window.SITE, UI = window.UI, I = window.Icons, e = UI.esc;
  const num = (i) => String(i + 1).padStart(2, "0");
  document.title = S.meta.title;
  document.documentElement.classList.add("js");

  const emph = (t) => e(t).replace(/\*(.+?)\*/g, "<em>$1</em>");
  const rv = (i = 0, kind = "") => `data-reveal="${kind}" style="--i:${i}"`;
  // Responsive photo: assets/photos/<name>-800.jpg plus a larger <name>-<big>.jpg
  const photo = (name, alt, { sizes, cls = "", big, w, h }) =>
    `<img class="${cls}" src="assets/photos/${e(name)}-800.jpg" srcset="assets/photos/${e(name)}-800.jpg 800w, assets/photos/${e(name)}-${big}.jpg ${big}w" sizes="${sizes}" alt="${e(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;

  const C = S.contact, K = S.consultation;
  const waHref = (msg) => `https://wa.me/${C.whatsapp.number}?text=${encodeURIComponent(msg)}`;
  const mailHref = (sub, body) => `mailto:${C.email}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
  const telHref = `tel:${C.phone.tel}`;

  /* ---------- Header ---------- */
  const portfolioNav = S.nav.filter((n) => n.href !== "#profile");
  const header = `
    <header class="site-header"><div class="container site-header__inner">
      <a class="brand" href="#home" aria-label="${e(S.brand.name)} — home">
        <img src="${e(S.brand.logo)}" alt="" width="48" height="48">
        <span class="brand__text"><span class="brand__name">${e(S.brand.name)}</span>
          <span class="brand__tag brand__tag--long">${e(S.brand.tagline)}</span><span class="brand__tag brand__tag--short">${e(S.brand.short)}</span></span>
      </a>
      <nav class="nav" id="nav" aria-label="Primary">
        ${portfolioNav.map((n) => `<a href="${e(n.href)}">${e(n.label)}</a>`).join("")}
        <div class="view-switch" role="group" aria-label="Page view">
          <a class="view-switch__btn" href="#home" data-view-link="portfolio">Portfolio</a>
          <a class="view-switch__btn" href="#profile" data-view-link="profile">${I.briefcase}<span>Profile</span></a>
        </div>
        <a class="nav__cta btn btn--gold btn--sm" href="${e(waHref(K.whatsappMessage))}" target="_blank" rel="noopener noreferrer">${I.whatsapp}Let's Discuss</a>
      </nav>
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span></button>
    </div></header>`;

  /* ---------- Hero (banner) ---------- */
  const h = S.hero;
  const hero = `
    <section class="hero" id="home" aria-labelledby="hero-title">
      <img class="hero__bg" src="${e(h.bg.src)}" alt="${e(h.bg.alt)}" width="${h.bg.w}" height="${h.bg.h}" fetchpriority="high">
      <div class="container hero__grid">
      <div class="hero__copy">
        <p class="hero__eyebrow"><span class="rule" aria-hidden="true"></span>${e(h.eyebrow)}</p>
        <h1 class="hero__title" id="hero-title">${emph(h.slogan)}</h1>
        <p class="hero__sub">${e(h.subtext)}</p>
        <ul class="hero__chips" aria-label="Focus areas">${h.chips.map((c) => `<li class="chip">${e(c)}</li>`).join("")}</ul>
      </div>
    </div></section>`;

  /* ---------- Sketchbook (second block of the opening) ---------- */
  const SK = window.SKETCHES, skBase = SK.base;
  const skItems = (id) => ((SK.categories.find((c) => c.id === id) || {}).pieces || [])
    .map((p) => ({ src: skBase + p.src + ".webp", thumb: skBase + p.src + "-thumb.webp", w: p.w, h: p.h, title: p.title, caption: p.caption }));
  const sketches = `
    <section class="sketchbook" id="sketches" aria-labelledby="sketches-title"><div class="container">
      <div class="sk-block" ${rv(0, "scale")}>
        <img class="sk-block__bg" src="${e(skBase + SK.banner.src)}" alt="${e(SK.banner.alt)}" width="1400" height="350" loading="lazy" decoding="async">
        <div class="sk-block__scrim" aria-hidden="true"></div>
        <div class="sk-block__content">
          <p class="sk-cta__quote"><span class="rule" aria-hidden="true"></span>${e(SK.quote)}<span class="rule" aria-hidden="true"></span></p>
          <div class="sk-cta__actions">
            ${UI.button({ label: "View full portfolio on Google Drive", href: S.links.drive, variant: "gold", icon: "external", external: true })}
            ${UI.button({ label: "Start a project", href: "#contact", variant: "ghost-light" })}
          </div>
        </div>
      </div>
    </div></section>`;

  /* ---------- Services ---------- */
  const sv = S.services;
  const services = `
    <section class="section services-section" id="services" aria-labelledby="services-title">
      <div class="svc-bg" aria-hidden="true">
        <div class="svc-bg__grid">${sv.list.slice(0, 6).map((s) => `
          <div class="svc-bg__cell"><img src="${e(skBase + s.image)}" alt="" width="1280" height="720" loading="lazy" decoding="async"></div>`).join("")}
        </div>
        <div class="svc-bg__scrim"></div>
      </div>
      <div class="container services-section__inner">
        <div ${rv()}>${UI.sectionHeader({ ...sv, id: "services" })}</div>
        <div class="svc-grid">${sv.list.map((s, i) => `
          <article class="svc" ${rv(i % 3)}>
            <span class="svc__icon" aria-hidden="true">${I[s.icon]}</span>
            <h3 class="svc__name">${e(s.title)}</h3>
            <span class="svc__go" aria-hidden="true">${I.arrow}</span>
          </article>`).join("")}</div>
      </div>
    </section>`;

  /* ---------- About / Profile ---------- */
  const a = S.about, h3 = (t, p) => `<div class="subhead" ${rv()}><h3>${e(t)}</h3>${p ? `<p>${e(p)}</p>` : ""}</div>`;
  const about = `
    <section class="section" id="about" aria-labelledby="about-title"><div class="container">
      <div ${rv()}>${UI.sectionHeader({ ...a, intro: a.headerIntro, id: "about" })}</div>

      <div class="profile-grid">
        <div class="profile-visual tilt-stage" ${rv(0, "left")}>
          <div class="portrait tilt" data-tilt>
            <span class="portrait__layer portrait__layer--1"></span><span class="portrait__layer portrait__layer--2"></span>
            <div class="portrait__frame">${photo(h.portrait.name, h.portrait.alt, { cls: "portrait__img", big: h.portrait.big, sizes: "(max-width: 900px) 80vw, 480px", w: 800, h: 800 })}</div>
            <span class="portrait__chip portrait__chip--a">${I.architecture}Architecture</span>
            <span class="portrait__chip portrait__chip--b">${I.interior}Interiors</span>
            <span class="portrait__chip portrait__chip--c">${I.materials}Materials</span>
            <span class="tilt__shine"></span>
          </div>
        </div>
        <div class="profile-copy" ${rv(1)}>
          <p class="label">${e(a.role)}</p>
          <h3 class="about__name">${e(a.name)}</h3>
          <p class="lead">${e(a.lead)}</p>
          ${a.paragraphs.map((t) => `<p class="profile-copy__p">${e(t)}</p>`).join("")}
          <div class="stats">${a.stats.map((st) => `<div class="stat"><strong data-count="${st.value}">${st.value}</strong><span>${e(st.label)}</span></div>`).join("")}</div>
          <blockquote class="about__motto">${e(a.motto)}</blockquote>
          <div class="profile-cta">
            ${UI.button({ label: "Book a Consultation", href: "#contact", variant: "primary" })}
            ${UI.button({ label: "View Portfolio", href: "#services", icon: "arrow" })}
            ${UI.button({ label: "Job Profile", href: "#profile", icon: "briefcase" })}
          </div>
        </div>
      </div>

      ${h3(a.pillars.title, a.pillars.intro)}
      <div class="pillars">${a.pillars.items.map((p, i) => `
        <article class="card card--hover pillar" ${rv(i)}><span class="icon-tile">${I[p.icon]}</span><h4>${e(p.title)}</h4><p>${e(p.text)}</p></article>`).join("")}</div>

      ${h3(a.approach.title, a.approach.intro)}
      <ol class="approach">${a.approach.steps.map((st, i) => `
        <li class="approach__step" ${rv(i)}>
          <span class="approach__icon">${I[st.icon]}</span>
          <span class="label approach__n">${num(i)}</span>
          <h4>${e(st.title)}</h4><p>${e(st.text)}</p>
        </li>`).join("")}</ol>

      <div class="about__split">
        <div ${rv(0, "left")}>
          ${h3(a.markets.title)}
          <div class="markets">${a.markets.items.map((mk) => `
            <article class="card market"><span class="icon-tile">${I[mk.icon]}</span><div><h4>${e(mk.title)}</h4><p>${e(mk.text)}</p></div></article>`).join("")}</div>
        </div>
        <div ${rv(1)}>
          ${h3(a.goals.title)}
          <ul class="goals">${a.goals.items.map((g, i) => `<li><span class="label">${num(i)}</span><p>${e(g)}</p></li>`).join("")}</ul>
        </div>
      </div>
    </div></section>`;

  /* ---------- Contact ---------- */
  const sel = (id, label, opts) => `
    <div class="field" data-field="${id}"><label for="${id}">${label}</label>
      <div class="select"><select id="${id}" name="${id}"><option value="">Not sure yet</option>${opts.map((o) => `<option>${e(o)}</option>`).join("")}</select></div>
    </div>`;
  const channel = ({ icon, title, sub, href, ext, copy, primary }) => `
    <div class="channel${primary ? " channel--primary" : ""}">
      <a class="channel__main" href="${e(href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>
        <span class="channel__icon">${I[icon]}</span>
        <span class="channel__text"><strong>${e(title)}</strong><small>${e(sub)}</small></span>
      </a>
      ${copy ? `<button class="channel__copy" type="button" data-copy="${e(copy)}" aria-label="Copy ${e(title)}">Copy</button>` : `<span class="channel__go">${I.arrow}</span>`}
    </div>`;
  const contact = `
    <section class="section" id="contact" aria-labelledby="contact-title"><div class="container">
      <div ${rv()}>${UI.sectionHeader({ ...C, id: "contact" })}</div>
      <div class="contact-panel" ${rv(0, "scale")}>
        <img class="contact-panel__bg" src="${e(skBase + "contact-bg.webp")}" alt="" width="1200" height="900" loading="lazy" decoding="async">
        <div class="contact-panel__copy">
          <span class="label info-card__label">Consultation</span>
          <h3>${e(K.title)}</h3>
          <p class="contact-panel__text">Reach Akshay directly, or send the details and he will reply personally.</p>
          <div class="channels">
            ${channel({ icon: "whatsapp", title: "WhatsApp Consultation", sub: C.whatsapp.label, href: waHref(K.whatsappMessage), ext: true, primary: true })}
            ${channel({ icon: "mail", title: "Email Consultation", sub: C.email, href: mailHref(K.emailSubject, K.emailBody), copy: C.email })}
            ${channel({ icon: "phone", title: "Direct Call", sub: C.phone.label, href: telHref, copy: C.phone.tel })}
          </div>
          <p class="reply-note"><span class="status__dot"></span>${e(C.replyNote)}</p>
        </div>
        <div class="card contact__form-card">
          <div class="form-success" id="form-success" tabindex="-1" hidden>
            <span class="form-success__tick"><svg viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M15 27l8 8 14-16"/></svg></span>
            <h3 id="success-title">Thank you!</h3>
            <p id="success-text"></p>
            <ol class="steps steps--compact">${C.steps.map((st, i) => `<li><span class="steps__n">${num(i)}</span><span><strong>${e(st.title)}</strong></span></li>`).join("")}</ol>
            <button class="btn" type="button" id="send-another">Send another message</button>
          </div>
          <div id="form-wrap">
            <div class="contact__form-head"><h3>Send a message</h3><p>Fields marked * are required.</p></div>
            <form class="form" id="contact-form" novalidate>
              <fieldset class="topics"><legend class="label">What do you need? <span>(optional)</span></legend>
                <div class="topics__list">${C.topics.map((t) => `<label class="topic"><input type="checkbox" name="topic" value="${e(t)}"><span>${e(t)}</span></label>`).join("")}</div>
              </fieldset>
              <div class="form__grid">
                ${UI.field({ id: "name", label: "Name *", autocomplete: "name" })}
                ${UI.field({ id: "mobile", label: "Mobile Number *", type: "tel", autocomplete: "tel", inputmode: "tel" })}
                ${UI.field({ id: "email", label: "Email ID *", type: "email", autocomplete: "email" })}
                ${sel("timeline", "Timeline (optional)", C.timelines)}
                <div class="form__full">${UI.field({ id: "message", label: "Message *", textarea: true })}<span class="counter" id="counter" aria-hidden="true">0 / 1000</span></div>
              </div>
              <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
              <div class="form__actions">
                <button class="btn btn--primary" type="submit" id="send-btn">${I.mail}<span>Send Message</span></button>
                <button class="btn" type="button" id="wa-btn">${I.whatsapp}<span>Send on WhatsApp</span></button>
              </div>
              <p class="form__status" id="form-status" role="status" aria-live="polite"></p>
            </form>
          </div>
        </div>
      </div>
      <ol class="next-steps" ${rv()}>${C.steps.map((st, i) => `<li><span class="steps__n">${num(i)}</span><span><strong>${e(st.title)}</strong><small>${e(st.text)}</small></span></li>`).join("")}</ol>
    </div></section>`;

  /* ---------- Portfolio & profiles ---------- */
  const P = S.profiles;
  const profHref = { ...S.links, whatsapp: waHref(K.whatsappMessage), email: "mailto:" + C.email };
  const isExt = (k) => !["email"].includes(k);
  const profiles = `
    <section class="section" id="profiles" aria-labelledby="profiles-title"><div class="container">
      <div ${rv()}>${UI.sectionHeader({ ...P, id: "profiles" })}</div>
      <div class="profiles">${P.items.map((it, i) => `
        <a class="card card--hover profile-tile" href="${e(profHref[it.link])}"${isExt(it.link) ? ' target="_blank" rel="noopener noreferrer"' : ""} ${rv(i % 3)}>
          <span class="icon-tile">${I[it.icon]}</span>
          <span class="profile-tile__text"><strong>${e(it.name)}</strong><small>${e(it.text)}</small></span>
          <span class="profile-tile__go">${I.external}</span>
        </a>`).join("")}</div>
    </div></section>`;

  /* ---------- Job Market Profile (second screen: #profile) ---------- */
  const JP = S.jobProfile;
  const jobProfileView = `
    <section class="job-hero" id="profile" aria-labelledby="job-profile-title">
      <div class="container">
        <div class="job-hero__top">
          ${UI.button({ label: "Back to Portfolio", href: "#home", icon: "back", size: "sm" })}
          <div class="job-hero__top-actions">
            <span class="job-status"><span class="status__dot"></span>${e(JP.availability)}</span>
            ${UI.button({ label: JP.resume.label, href: JP.resume.href, icon: "download", size: "sm", attrs: `download="${e(JP.resume.fileName)}"` })}
          </div>
        </div>
        <div class="job-hero__grid">
          <div class="job-hero__copy" ${rv(0)}>
            <p class="hero__eyebrow"><span class="rule" aria-hidden="true"></span>${e(JP.eyebrow)}</p>
            <h1 class="hero__title job-hero__title" id="job-profile-title">${emph(JP.headline)}</h1>
            <p class="lead">${e(a.name)} — ${e(a.role)}</p>
            <p class="profile-copy__p">${e(JP.summary)}</p>
            <div class="job-facts">
              ${JP.facts.map((f) => `<div class="job-fact"><span class="label">${e(f.label)}</span><strong>${e(f.value)}</strong></div>`).join("")}
            </div>
            <div class="profile-cta">
              ${UI.button({ label: "Contact / Hire Akshay", href: "#contact", variant: "primary", icon: "mail" })}
              ${UI.button({ label: "WhatsApp Directly", href: waHref("Hello Akshay, I reviewed your job profile and would like to discuss a role."), variant: "gold", icon: "whatsapp", external: true })}
              ${UI.button({ label: "LinkedIn Profile", href: S.links.linkedin, icon: "linkedin", external: true })}
            </div>
          </div>
          <div class="job-hero__card card" ${rv(1)}>
            <div class="job-hero__portrait">
              ${photo(h.portrait.name, h.portrait.alt, { cls: "portrait__img", big: h.portrait.big, sizes: "(max-width: 900px) 80vw, 360px", w: 800, h: 800 })}
            </div>
            <div class="job-hero__card-body">
              <strong>${e(a.name)}</strong>
              <span>${e(S.brand.short)}</span>
              <div class="job-hero__direct">
                <a href="${e(mailHref("Job Opportunity — " + a.name, ""))}">${I.mail}<span>${e(C.email)}</span></a>
                <a href="${e(telHref)}">${I.phone}<span>${e(C.phone.label)}</span></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="roles-title"><div class="container">
      <div ${rv()}>${UI.sectionHeader({ ...JP.targetRoles, id: "roles" })}</div>
      <div class="pillars">${JP.targetRoles.items.map((item, i) => `
        <article class="card card--hover pillar" ${rv(i)}><span class="icon-tile">${I[item.icon]}</span><h4>${e(item.title)}</h4><p>${e(item.text)}</p></article>`).join("")}</div>
    </div></section>

    <section class="section" aria-labelledby="skills-title"><div class="container">
      <div ${rv()}>${UI.sectionHeader({ ...JP.skills, id: "skills" })}</div>
      <div class="skills-grid">${JP.skills.groups.map((grp, i) => `
        <article class="card skill-card" ${rv(i)}>
          <div class="skill-card__head"><span class="label">${num(i)}</span><h3>${e(grp.title)}</h3></div>
          <ul class="skill-card__chips">${grp.items.map((sk) => `<li class="chip">${e(sk)}</li>`).join("")}</ul>
        </article>`).join("")}</div>
    </div></section>

    <section class="section section--alt" aria-labelledby="value-title"><div class="container">
      <div ${rv()}>${UI.sectionHeader({ ...JP.value, id: "value" })}</div>
      <div class="value-grid">${JP.value.items.map((v, i) => `
        <article class="card card--hover value-card" ${rv(i)}>
          <span class="label value-card__num">${num(i)}</span>
          <h4>${e(v.title)}</h4>
          <p>${e(v.text)}</p>
        </article>`).join("")}</div>
    </div></section>

    <section class="section" aria-labelledby="job-links-title"><div class="container">
      <div ${rv()}>${UI.sectionHeader({ index: "04", title: JP.linksTitle, intro: JP.linksIntro, id: "job-links" })}</div>
      <div class="profiles">${P.items.map((it, i) => `
        <a class="card card--hover profile-tile" href="${e(profHref[it.link])}"${isExt(it.link) ? ' target="_blank" rel="noopener noreferrer"' : ""} ${rv(i % 3)}>
          <span class="icon-tile">${I[it.icon]}</span>
          <span class="profile-tile__text"><strong>${e(it.name)}</strong><small>${e(it.text)}</small></span>
          <span class="profile-tile__go">${I.external}</span>
        </a>`).join("")}</div>
      <div class="job-bottom-cta card" ${rv()}>
        <div>
          <h3>Want to see the full portfolio &amp; drawings?</h3>
          <p>Switch back to the main portfolio screen or jump straight to the enquiry form.</p>
        </div>
        <div class="profile-cta">
          ${UI.button({ label: "Explore Full Portfolio", href: "#home", variant: "primary", icon: "back" })}
          ${UI.button({ label: "Go to Contact Form", href: "#contact", icon: "arrow" })}
        </div>
      </div>
    </div></section>`;

  /* ---------- Footer ---------- */
  const footer = `
    <footer class="site-footer"><div class="container">
      <div class="site-footer__top">
        <div class="site-footer__brand">
          <img src="${e(S.brand.logo)}" alt="" width="48" height="48" loading="lazy">
          <div><strong>${e(S.brand.name)}</strong><span>${e(S.brand.tagline)}</span></div>
        </div>
        <nav class="site-footer__nav" aria-label="Footer">${S.nav.map((n) => `<a href="${e(n.href)}">${e(n.label)}</a>`).join("")}</nav>
      </div>
      <div class="site-footer__social" aria-label="Profiles">${P.items.map((it) => `<a class="social" href="${e(profHref[it.link])}"${isExt(it.link) ? ' target="_blank" rel="noopener noreferrer"' : ""} aria-label="${e(it.name)}" title="${e(it.name)}">${I[it.icon]}</a>`).join("")}</div>
      <div class="site-footer__bottom"><span>${e(S.footer.note)}</span><span>Every drawing on this site is Akshay Adroja's own work.</span></div>
    </div></footer>`;

  document.getElementById("app").innerHTML =
    header +
    '<main id="main">' +
      '<div id="view-portfolio">' + '<div class="intro">' + hero + sketches + "</div>" + services + about + contact + profiles + "</div>" +
      '<div id="view-profile" hidden>' + jobProfileView + "</div>" +
    "</main>" +
    footer;

  /* ---------- Motion ---------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Scroll reveal; hand transforms back to tilt once the reveal has finished
  const revealIO = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const t = en.target; t.classList.add("is-in"); revealIO.unobserve(t);
    setTimeout(() => { t.removeAttribute("data-reveal"); t.classList.remove("is-in"); }, 1400);
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll("[data-reveal]").forEach((n) => revealIO.observe(n));

  // Count-up for profile stats
  const countIO = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count; countIO.unobserve(el);
    if (reduce) return;
    const t0 = performance.now(), dur = 1100;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    el.textContent = "0"; requestAnimationFrame(step);
  }), { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach((n) => countIO.observe(n));

  // Header state on scroll
  const hdr = document.querySelector(".site-header"), bg = document.querySelector(".hero__bg");
  let tick = false;
  const onScroll = () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      hdr.classList.toggle("is-scrolled", scrollY > 8);
      if (bg && !reduce && scrollY < innerHeight) bg.style.transform = `translateY(${scrollY * 0.08}px) scale(1.06)`;
      tick = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // 3D tilt following the pointer (mouse only)
  if (fine && !reduce) {
    const max = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tilt-max")) || 6;
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      el.addEventListener("pointermove", (ev) => {
        const r = el.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        el.classList.add("is-tilting");
        el.style.transform = `rotateX(${(0.5 - y) * max * 2}deg) rotateY(${(x - 0.5) * max * 2}deg)`;
        el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
      });
      el.addEventListener("pointerleave", () => { el.classList.remove("is-tilting"); el.style.transform = ""; });
    });
  }

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector(".nav-toggle"), nav = document.getElementById("nav");
  const setNav = (open) => { nav.classList.toggle("is-open", open); toggle.setAttribute("aria-expanded", open); document.body.classList.toggle("nav-open", open); };
  toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (ev) => { if (ev.target.closest("a")) setNav(false); });
  addEventListener("keydown", (ev) => { if (ev.key === "Escape") setNav(false); });

  // Active nav link & multi-screen routing (#profile vs portfolio sections)
  const links = [...nav.querySelectorAll("a:not(.nav__cta):not(.view-switch__btn)")];
  const portfolioView = document.getElementById("view-portfolio"), profileView = document.getElementById("view-profile");
  const viewBtns = [...document.querySelectorAll("[data-view-link]")];
  const footerLinks = [...document.querySelectorAll(".site-footer__nav a")];
  const skipLink = document.querySelector(".skip-link");

  const applyRoute = (fromHashChange = false) => {
    const hash = location.hash || "#home";
    const isProfile = hash === "#profile";
    const switched = isProfile ? profileView.hidden : portfolioView.hidden;

    portfolioView.hidden = isProfile;
    profileView.hidden = !isProfile;
    document.body.dataset.view = isProfile ? "profile" : "portfolio";
    document.title = isProfile ? JP.metaTitle : S.meta.title;
    if (skipLink) skipLink.setAttribute("href", isProfile ? "#profile" : "#home");

    viewBtns.forEach((b) => {
      const on = b.dataset.viewLink === (isProfile ? "profile" : "portfolio");
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-current", on ? "page" : "false");
    });
    footerLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === hash));

    if (isProfile) {
      links.forEach((l) => l.classList.remove("is-active"));
      scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    if (hash === "#home") {
      links.forEach((l) => l.classList.remove("is-active"));
      if (fromHashChange || switched) scrollTo({ top: 0, behavior: reduce || switched ? "auto" : "smooth" });
      return;
    }

    const target = portfolioView.querySelector(hash);
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: reduce || switched ? "auto" : "smooth" }));
    }
  };

  addEventListener("hashchange", () => applyRoute(true));
  applyRoute(false);

  const io = new IntersectionObserver((entries) => {
    if (portfolioView.hidden) return;
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  portfolioView.querySelectorAll("section[id]").forEach((sec) => io.observe(sec));

  /* ---------- Sketchbook lightbox ---------- */
  const openCat = (id, start = 0) => { const c = SK.categories.find((x) => x.id === id); if (c) UI.lightbox.open(skItems(id), start, c.title); };
  document.querySelector(".sketchbook").addEventListener("click", (ev) => { const t = ev.target.closest("[data-cat]"); if (t) openCat(t.dataset.cat, +(t.dataset.i || 0)); });

  /* ---------- Contact form ---------- */
  const form = document.getElementById("contact-form"), status = document.getElementById("form-status");
  const sendBtn = document.getElementById("send-btn"), waBtn = document.getElementById("wa-btn");
  const wrap = document.getElementById("form-wrap"), done = document.getElementById("form-success");
  const rules = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    mobile: (v) => { const d = v.replace(/\D/g, ""); return /^\+?[\d\s\-()]+$/.test(v.trim()) && d.length >= 7 && d.length <= 15 ? "" : "Enter a valid phone number (7–15 digits)."; },
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email address, e.g. name@example.com."),
    message: (v) => (v.trim().length >= 10 ? "" : "Please write at least 10 characters so I can help properly."),
  };
  const touched = new Set();
  const check = (k) => {
    const err = rules[k](form.elements[k].value), box = form.querySelector(`[data-field="${k}"]`);
    box.dataset.invalid = !!err; box.dataset.valid = !err && form.elements[k].value.trim() !== "";
    document.getElementById(k + "-err").textContent = err;
    form.elements[k].setAttribute("aria-invalid", !!err); return !err;
  };
  Object.keys(rules).forEach((k) => {
    form.elements[k].addEventListener("blur", () => { touched.add(k); check(k); });
    form.elements[k].addEventListener("input", () => { if (touched.has(k)) check(k); });
  });
  const counter = document.getElementById("counter");
  form.elements.message.setAttribute("maxlength", 1000);
  form.elements.message.addEventListener("input", () => { counter.textContent = form.elements.message.value.length + " / 1000"; });

  const say = (txt, state = "") => { status.textContent = txt; status.dataset.state = state; };
  const values = () => ({
    name: form.elements.name.value.trim(), mobile: form.elements.mobile.value.trim(), email: form.elements.email.value.trim(),
    timeline: form.elements.timeline.value, message: form.elements.message.value.trim(),
    topics: [...form.querySelectorAll('input[name="topic"]:checked')].map((i) => i.value),
  });
  const composed = (d) => [
    d.topics.length ? `Interested in: ${d.topics.join(", ")}` : "",
    d.timeline ? `Timeline: ${d.timeline}` : "", "",
    d.message, "", `— ${d.name}`, `Mobile: ${d.mobile}`, `Email: ${d.email}`,
  ].filter((x, i, a) => x !== "" || (a[i - 1] !== "" && i)).join("\n");

  const focusFirstInvalid = (keys) => {
    const bad = keys.filter((k) => { touched.add(k); return !check(k); });
    if (bad.length) { form.elements[bad[0]].focus(); say(bad.length === 1 ? "Please fix the highlighted field." : "Please fix the highlighted fields.", "error"); }
    return !bad.length;
  };
  const showDone = (name, text) => {
    document.getElementById("success-title").textContent = "Thank you, " + name.split(" ")[0] + "!";
    document.getElementById("success-text").textContent = text;
    wrap.hidden = true; done.hidden = false; done.classList.add("is-in");
    done.focus({ preventScroll: true }); done.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  };
  document.getElementById("send-another").addEventListener("click", () => {
    form.reset(); touched.clear(); counter.textContent = "0 / 1000"; say("");
    form.querySelectorAll(".field").forEach((f) => { f.dataset.invalid = ""; f.dataset.valid = ""; });
    done.hidden = true; wrap.hidden = false; form.elements.name.focus();
  });

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault(); say("");
    if (!focusFirstInvalid(Object.keys(rules))) return;
    const d = values();
    if (form.elements.website.value) return showDone(d.name, "Your message has been sent."); // honeypot: bots only
    sendBtn.disabled = true; sendBtn.querySelector("span").textContent = "Sending…"; sendBtn.classList.add("is-loading");
    try {
      if (C.formEndpoint) {
        const r = await fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
        if (!r.ok) throw new Error("send failed");
        showDone(d.name, "Your message has been sent. I'll reply to " + d.email + " as soon as possible.");
      } else {
        location.href = mailHref("Portfolio enquiry from " + d.name, composed(d));
        showDone(d.name, "Your email app should now open with your message ready to send. If nothing opened, email " + C.email + " or message me on WhatsApp.");
      }
    } catch (_) {
      say("Couldn't send right now. Please use WhatsApp, email or call instead.", "error");
    } finally {
      sendBtn.disabled = false; sendBtn.querySelector("span").textContent = "Send Message"; sendBtn.classList.remove("is-loading");
    }
  });

  waBtn.addEventListener("click", () => {
    if (!focusFirstInvalid(["name", "message"])) return;
    const d = values(); say("Opening WhatsApp…", "success");
    window.open(waHref("Hello Akshay, " + composed({ ...d, mobile: d.mobile || "—", email: d.email || "—" })), "_blank", "noopener");
  });

  // Copy email / phone
  document.querySelectorAll("[data-copy]").forEach((btn) => btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = "Copied"; btn.classList.add("is-done"); }
    catch (_) { btn.textContent = "Press ⌘/Ctrl+C"; }
    setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("is-done"); }, 1800);
  }));
})();
