(function () {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  const SIDE_KEY = window.INVITE_SIDE || "bride";
  const SIDE = CFG.sides[SIDE_KEY] || CFG.sides.bride;
  const BASE = window.BASE_PATH || "./";

  const resolveAsset = (path) => {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    return BASE + path.replace(/^\.?\//, "");
  };

  // =========================================================================
  // 1. POPULATE DYNAMIC CONTENT (BRIDE OR GROOM SIDE)
  // =========================================================================
  document.title = SIDE.pageTitle;

  // Bind dot-notation text fields
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const val = el.dataset.bind.split(".").reduce((acc, k) => (acc ? acc[k] : ""), CFG);
    if (val) el.textContent = val;
  });

  // Ganesha Artwork
  const ganeshaSrc = resolveAsset(CFG.ganeshaImage);
  document.querySelectorAll("[data-ganesha-img]").forEach((img) => {
    img.src = ganeshaSrc;
    img.onerror = () => {
      img.src = resolveAsset("assets/ganesha.svg");
    };
  });

  // Curtain Details
  document.getElementById("mono-first").textContent = SIDE.monogram[0];
  document.getElementById("mono-second").textContent = SIDE.monogram[1];
  document.getElementById("curtain-couple-names").textContent = SIDE.coupleHeadline;

  // Host Details
  document.getElementById("host-intro-text").textContent = SIDE.hostIntro;
  document.getElementById("host-family-lead").textContent = SIDE.hostFamilyLead;
  document.getElementById("host-subline-text").textContent = SIDE.hostSubline;

  // Render Bride & Groom Blocks in Side-Specific Order
  const renderPerson = (person, isPrimaryHost) => {
    const grandLine =
      !isPrimaryHost && person.grandparents && person.grandparents.trim() !== ""
        ? `<p class="person-meta">${person.relationToGrandparents} <strong>${person.grandparents}</strong></p>`
        : "";
    return `
      <h2 class="person-name">${person.name}</h2>
      ${grandLine}
      <p class="person-meta">${person.relationToParents} <strong>${person.parents}</strong></p>
      <p class="person-residence">${person.residence}</p>
    `;
  };

  const primaryKey = SIDE.order[0];
  const secondaryKey = SIDE.order[1];
  document.getElementById("person-primary").innerHTML = renderPerson(CFG[primaryKey], true);
  document.getElementById("person-secondary").innerHTML = renderPerson(CFG[secondaryKey], false);

  // Venue Map Link
  const mapBtn = document.getElementById("venue-map-btn");
  mapBtn.href = CFG.venue.mapsUrl;

  // Footer
  document.getElementById("footer-monogram").textContent = `${SIDE.monogram[0]} ✦ ${SIDE.monogram[1]}`;
  const footerFamily = document.getElementById("footer-family");
  footerFamily.textContent = SIDE.footerFamily;
  if (SIDE.pratishthan) {
    const pratishthan = document.createElement("p");
    pratishthan.className = "footer-pratishthan";
    pratishthan.textContent = SIDE.pratishthan;
    footerFamily.insertAdjacentElement("beforebegin", pratishthan);
  }

  // Direct Phone Link in RSVP
  const phoneLink = document.getElementById("rsvp-phone-link");
  phoneLink.href = `tel:+${SIDE.rsvpWhatsApp}`;
  phoneLink.textContent = SIDE.rsvpDisplayPhone;

  // =========================================================================
  // 2. RENDER EVENTS TIMELINE
  // =========================================================================
  const ICONS = {
    kalash: "🏺",
    diya: "🪔",
    mehendi: "🌿",
    tilak: "❖",
    feast: "🍽️",
    baraat: "🐎",
    pheras: "🔥"
  };

  const eventsContainer = document.getElementById("events-container");
  eventsContainer.innerHTML = SIDE.events
    .map((group) => {
      const itemsHtml = group.items
        .map(
          (item) => `
          <div class="event-item">
            <div class="event-icon" aria-hidden="true">${ICONS[item.icon] || "✦"}</div>
            <div class="event-info">
              <h3>
                ${item.title}
                ${item.titleHindi ? `<span class="event-hindi devanagari">(${item.titleHindi})</span>` : ""}
              </h3>
              ${item.note ? `<p class="event-note">${item.note}</p>` : ""}
            </div>
            <span class="event-time">${item.time}</span>
          </div>`
        )
        .join("");

      return `
        <article class="day-group reveal ${group.highlight ? "is-highlight" : ""}">
          <header class="day-header">
            <h3 class="day-date-en">${group.date}</h3>
            <span class="day-date-hi devanagari">${group.dateHindi}</span>
          </header>
          <div class="event-list">${itemsHtml}</div>
        </article>`;
    })
    .join("");
  if (SIDE.baraatNote) {
    const baraatNote = document.createElement("p");
    baraatNote.className = "baraat-note";
    baraatNote.textContent = SIDE.baraatNote;
    eventsContainer.insertAdjacentElement("afterend", baraatNote);
  }

  // =========================================================================
  // 3. CURTAIN UNLOCK + MUSIC AUTO-START
  // =========================================================================
  const overlay = document.getElementById("curtain-overlay");
  const openBtn = document.getElementById("open-invite-btn");
  const mainEl = document.getElementById("main-invitation");
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");

  audio.src = resolveAsset(CFG.musicFile);
  let musicPlaying = false;

  const startMusic = () => {
    audio.volume = 0.55;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          musicPlaying = true;
          musicBtn.classList.remove("hidden", "is-muted");
          musicBtn.classList.add("is-playing");
        })
        .catch(() => {
          // Music file not uploaded yet or blocked; show muted toggle gracefully
          musicPlaying = false;
          musicBtn.classList.remove("hidden", "is-playing");
          musicBtn.classList.add("is-muted");
        });
    }
  };

  openBtn.addEventListener("click", () => {
    overlay.classList.add("is-opening");
    document.body.classList.remove("locked");
    mainEl.removeAttribute("aria-hidden");
    mainEl.classList.add("is-visible");
    window.scrollTo(0, 0);

    startMusic();

    setTimeout(() => {
      overlay.classList.add("is-opened");
    }, 1150);
  });

  musicBtn.addEventListener("click", () => {
    if (musicPlaying) {
      audio.pause();
      musicPlaying = false;
      musicBtn.classList.remove("is-playing");
      musicBtn.classList.add("is-muted");
    } else {
      startMusic();
    }
  });

  // =========================================================================
  // 4. LIVE COUNTDOWN & ANDROID / iOS CALENDAR LINKS
  // =========================================================================
  const targetTime = new Date(CFG.weddingDateISO).getTime();
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");
  const cdMsg = document.getElementById("countdown-message");

  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  const updateCountdown = () => {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      cdDays.textContent = "00";
      cdHours.textContent = "00";
      cdMins.textContent = "00";
      cdSecs.textContent = "00";
      cdMsg.textContent = "The auspicious celebrations are underway!";
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMins.textContent = pad(mins);
    cdSecs.textContent = pad(secs);
  };
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Google Calendar URL (Android / Web)
  const gCalUrl = new URL("https://calendar.google.com/calendar/render");
  gCalUrl.searchParams.set("action", "TEMPLATE");
  gCalUrl.searchParams.set("text", SIDE.calendarTitle);
  gCalUrl.searchParams.set("dates", `${CFG.calendar.startUTC}/${CFG.calendar.endUTC}`);
  gCalUrl.searchParams.set("location", CFG.calendar.location);
  gCalUrl.searchParams.set(
    "details",
    `You are cordially invited to the wedding of ${SIDE.coupleHeadline}. Venue: ${CFG.venue.name}, ${CFG.venue.address}. Map: ${CFG.venue.mapsUrl}`
  );
  document.getElementById("google-cal-btn").href = gCalUrl.toString();

  // Apple / iOS .ics Download
  document.getElementById("apple-cal-btn").addEventListener("click", () => {
    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Royal Wedding Invitation//EN",
      "BEGIN:VEVENT",
      `DTSTART:${CFG.calendar.startUTC}`,
      `DTEND:${CFG.calendar.endUTC}`,
      `SUMMARY:${SIDE.calendarTitle}`,
      `LOCATION:${CFG.calendar.location}`,
      `DESCRIPTION:You are cordially invited to the wedding of ${SIDE.coupleHeadline}. Directions: ${CFG.venue.mapsUrl}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${SIDE.coupleHeadline.replace(/\s+/g, "-")}-Wedding.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // =========================================================================
  // 5. GALLERY & LIGHTBOX
  // =========================================================================
  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");
  let currentPhotoIdx = 0;

  galleryGrid.innerHTML = CFG.gallery
    .map(
      (photo, idx) => `
      <figure class="gallery-card reveal" data-idx="${idx}" tabindex="0" role="button" aria-label="View ${photo.caption}">
        <div class="gallery-img-wrap">
          <img src="${resolveAsset(photo.src)}" alt="${photo.caption}" loading="lazy" />
        </div>
        <figcaption class="gallery-caption">${photo.caption}</figcaption>
      </figure>`
    )
    .join("");

  const openLightbox = (idx) => {
    currentPhotoIdx = (idx + CFG.gallery.length) % CFG.gallery.length;
    const photo = CFG.gallery[currentPhotoIdx];
    lbImg.src = resolveAsset(photo.src);
    lbImg.alt = photo.caption;
    lbCap.textContent = photo.caption;
    lightbox.hidden = false;
  };

  galleryGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".gallery-card");
    if (card) openLightbox(Number(card.dataset.idx));
  });

  document.getElementById("lightbox-close").addEventListener("click", () => {
    lightbox.hidden = true;
  });
  document.getElementById("lightbox-prev").addEventListener("click", () => openLightbox(currentPhotoIdx - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => openLightbox(currentPhotoIdx + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.hidden = true;
  });

  // =========================================================================
  // 6. WHATSAPP RSVP SUBMISSION
  // =========================================================================
  document.getElementById("rsvp-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rsvp-name").value.trim();
    const guests = document.getElementById("rsvp-guests").value;
    const attendance = document.querySelector('input[name="attendance"]:checked').value;
    const note = document.getElementById("rsvp-message").value.trim();

    if (!name) return;

    const lines = [
      `🙏 *Wedding RSVP — ${SIDE.coupleHeadline}*`,
      ``,
      `*Name:* ${name}`,
      `*Response:* ${attendance}`,
      `*Guests:* ${guests}`,
      note ? `*Blessings:* ${note}` : ""
    ].filter(Boolean);

    const waUrl = `https://wa.me/${SIDE.rsvpWhatsApp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  // Back to Top
  document.getElementById("back-to-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // =========================================================================
  // 7. SCROLL REVEAL OBSERVER
  // =========================================================================
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // =========================================================================
  // 8. SUBTLE AMBIENT GOLDEN PARTICLES CANVAS
  // =========================================================================
  const canvas = document.getElementById("petal-canvas");
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const particles = Array.from({ length: 24 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2.2 + 0.9,
    vy: Math.random() * 0.35 + 0.12,
    vx: (Math.random() - 0.5) * 0.25,
    alpha: Math.random() * 0.45 + 0.18
  }));

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
      if (p.x > w + 10) p.x = -10;
      if (p.x < -10) p.x = w + 10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(196, 154, 72, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  };
  tick();
})();
