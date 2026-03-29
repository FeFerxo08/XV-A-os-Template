const config = window.XV_CONFIG;

const dom = {
  introScreen: document.getElementById("introScreen"),
  openInvitationBtn: document.getElementById("openInvitationBtn"),
  siteWrapper: document.getElementById("siteWrapper"),
  hero: document.getElementById("hero"),
  bgMusic: document.getElementById("bgMusic"),
  musicToggle: document.getElementById("musicToggle"),
  musicIcon: document.getElementById("musicIcon"),
  galleryGrid: document.getElementById("galleryGrid"),
  eventCards: document.getElementById("eventCards"),
  timelineContainer: document.getElementById("timelineContainer"),
  dressSwatches: document.getElementById("dressSwatches"),
  giftGrid: document.getElementById("giftGrid"),
  familyGrid: document.getElementById("familyGrid"),
  lightbox: document.getElementById("lightbox"),
  lightboxImage: document.getElementById("lightboxImage"),
  lightboxClose: document.getElementById("lightboxClose"),
  primaryWhatsappButton: document.getElementById("primaryWhatsappButton"),
  secondaryMapsButton: document.getElementById("secondaryMapsButton")
};

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && typeof value === "string") {
    el.textContent = value;
  }
}

function setOptionalSection(id, shouldShow) {
  const section = document.getElementById(id);
  if (section && !shouldShow) {
    section.classList.add("is-hidden");
  }
}

function buildWhatsAppUrl() {
  return `https://wa.me/${config.contact.whatsappNumber}?text=${encodeURIComponent(config.contact.whatsappMessage)}`;
}

function applyBaseConfig() {
  document.title = config.branding.siteTitle;

  setText("introOverline", config.intro.overline);
  setText("introName", config.quinceanera.name);
  setText("introDate", config.event.readableHeroDate);
  setText("introMessage", config.intro.message);
  
  setText("heroKicker", config.hero.kicker);
  setText("heroMonogram", config.branding.monogram);
  setText("heroName", config.quinceanera.name);
  setText("heroPhrase", config.hero.phrase);
  setText("heroReadableDate", config.event.readableDate);
  
  setText("countdownMessage", config.countdown.message);
  
  setText("storyKicker", config.story.kicker);
  setText("storyTitle", config.story.title);
  setText("storyText", config.story.text);
  
  setText("eventIntroText", config.eventIntroText);
  
  setText("dressCodeKicker", config.dressCode.kicker);
  setText("dressCodeTitle", config.dressCode.title);
  setText("dressCodeText", config.dressCode.text);
  setText("dressCodeNote", config.dressCode.note);
  
  setText("galleryIntroText", config.gallery.introText);
  setText("giftsIntroText", config.gifts.introText);
  setText("rsvpText", config.rsvp.text);
  
  setText("footerMonogram", config.branding.monogram);
  setText("footerNames", config.quinceanera.name);
  setText("footerText", config.footer.text);

  dom.hero.style.backgroundImage = `url('${config.media.heroImage}')`;
  dom.bgMusic.src = config.media.music;

  const storyImage = document.getElementById("storyImage");
  const dressCodeImage = document.getElementById("dressCodeImage");

  if (storyImage) storyImage.src = config.media.storyImage;
  if (dressCodeImage) dressCodeImage.src = config.media.dressCodeImage;

  const whatsappUrl = buildWhatsAppUrl();
  if (dom.primaryWhatsappButton) dom.primaryWhatsappButton.href = whatsappUrl;

  setOptionalSection("storySection", config.sections.showStory);
  setOptionalSection("timelineSection", config.sections.showTimeline);
  setOptionalSection("dressCodeSection", config.sections.showDressCode);
  setOptionalSection("gallerySection", config.sections.showGallery);
  setOptionalSection("giftsSection", config.sections.showGifts);
  setOptionalSection("familySection", config.sections.showFamily);
  setOptionalSection("rsvpSection", config.sections.showRsvpPlaceholder);
}

function renderEvents() {
  dom.eventCards.innerHTML = "";

  config.events.forEach((eventItem) => {
    const article = document.createElement("article");
    article.className = "event-card reveal";

    const mapHtml = eventItem.showMap
      ? `
        <div class="map-embed">
          <iframe
            src="${eventItem.mapEmbedUrl}"
            loading="lazy"
            allowfullscreen
            referrerpolicy="no-referrer-when-downgrade"
            title="Mapa de ${eventItem.title}"
          ></iframe>
        </div>
      `
      : "";

    article.innerHTML = `
      <span class="event-card-badge">${eventItem.badge}</span>
      <h3 class="event-card-title">${eventItem.title}</h3>
      <p class="event-card-line">${eventItem.datetime}</p>
      <p class="event-card-line">${eventItem.address}</p>
      <p class="event-card-line">${eventItem.description}</p>
      <div class="event-card-actions">
        <a class="btn btn-primary" href="${eventItem.mapsLink}" target="_blank" rel="noopener noreferrer">${eventItem.buttonLabel || "Ver ubicación"}</a>
        <a class="btn btn-secondary" href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">Confirmar asistencia</a>
      </div>
      ${mapHtml}
    `;

    dom.eventCards.appendChild(article);
  });
}

function renderTimeline() {
  dom.timelineContainer.innerHTML = "";

  config.timeline.forEach((item) => {
    const block = document.createElement("article");
    block.className = "timeline-item";
    block.innerHTML = `
      <span class="timeline-time">${item.time}</span>
      <h3 class="timeline-title">${item.title}</h3>
      <p class="timeline-copy">${item.description}</p>
    `;
    dom.timelineContainer.appendChild(block);
  });
}

function renderDressSwatches() {
  dom.dressSwatches.innerHTML = "";

  config.dressCode.palette.forEach((color) => {
    const swatch = document.createElement("span");
    swatch.className = "dress-swatch";
    swatch.style.background = color;
    swatch.setAttribute("aria-label", `Tono sugerido ${color}`);
    dom.dressSwatches.appendChild(swatch);
  });
}

function renderGallery() {
  dom.galleryGrid.innerHTML = "";

  config.media.gallery.forEach((src, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "gallery-card";
    card.setAttribute("aria-label", `Abrir imagen ${index + 1}`);

    const img = document.createElement("img");
    img.src = src;
    img.alt = `Foto de galería ${index + 1}`;
    img.loading = "lazy";

    card.appendChild(img);
    card.addEventListener("click", () => openLightbox(src, img.alt));
    dom.galleryGrid.appendChild(card);
  });
}

function renderGifts() {
  dom.giftGrid.innerHTML = "";

  config.gifts.items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "gift-card reveal";
    card.innerHTML = `
      <span class="gift-card-badge">${item.badge}</span>
      <h3 class="gift-card-title">${item.title}</h3>
      <p class="gift-card-copy">${item.description}</p>
      <a class="btn btn-secondary" href="${item.buttonUrl}" target="_blank" rel="noopener noreferrer">${item.buttonLabel}</a>
    `;
    dom.giftGrid.appendChild(card);
  });
}

function renderFamily() {
  dom.familyGrid.innerHTML = "";

  config.family.forEach((item) => {
    const card = document.createElement("article");
    card.className = "family-card reveal";
    card.innerHTML = `
      <span class="family-role">${item.role}</span>
      <h3 class="family-name">${item.name}</h3>
      <p class="family-copy">${item.copy}</p>
    `;
    dom.familyGrid.appendChild(card);
  });
}

function startCountdown() {
  const eventDate = new Date(config.event.date).getTime();
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  function updateCountdown() {
    const now = Date.now();
    const distance = eventDate - now;

    if (distance <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function setupIntro() {
  dom.openInvitationBtn.addEventListener("click", async () => {
    dom.introScreen.classList.add("hidden-intro");
    dom.siteWrapper.classList.remove("hidden");

    try {
      await dom.bgMusic.play();
      dom.musicIcon.textContent = "❚❚";
    } catch (error) {
      dom.musicIcon.textContent = "▶";
    }
  });
}

function setupMusicControl() {
  dom.musicToggle.addEventListener("click", async () => {
    if (dom.bgMusic.paused) {
      try {
        await dom.bgMusic.play();
        dom.musicIcon.textContent = "❚❚";
      } catch (error) {
        dom.musicIcon.textContent = "▶";
      }
    } else {
      dom.bgMusic.pause();
      dom.musicIcon.textContent = "▶";
    }
  });
}

function openLightbox(src, alt) {
  dom.lightboxImage.src = src;
  dom.lightboxImage.alt = alt;
  dom.lightbox.classList.add("open");
  dom.lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  dom.lightbox.classList.remove("open");
  dom.lightbox.setAttribute("aria-hidden", "true");
  dom.lightboxImage.src = "";
}

function setupLightbox() {
  dom.lightboxClose.addEventListener("click", closeLightbox);
  dom.lightbox.addEventListener("click", (event) => {
    if (event.target === dom.lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
  });
}

function init() {
  applyBaseConfig();
  renderEvents();
  renderTimeline();
  renderDressSwatches();
  renderGallery();
  renderGifts();
  renderFamily();
  startCountdown();
  setupIntro();
  setupMusicControl();
  setupLightbox();
  setupRevealAnimations();
}

document.addEventListener("DOMContentLoaded", init);