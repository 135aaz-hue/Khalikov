(function () {
  "use strict";

  // ========================= НАСТРОЙКИ И РЕДАКТИРУЕМЫЕ ДАННЫЕ =========================

  const artist = {
    id: "rostislav-khalikov",
    name: { ru: "Ростислав Халиков", en: "Rostislav Khalikov" },
    portrait: "assets/images/IMG_9715.JPG"
  };

  const platforms = [
    { id: "yandex", name: "Яндекс Музыка", url: "https://music.yandex.ru/artist/18720236" },
    { id: "apple", name: "Apple Music", url: "https://music.apple.com/us/artist/rostislav-khalikov/1668967853" },
    { id: "spotify", name: "Spotify", url: "https://open.spotify.com/artist/3fVm9Wr97TUQOHKiuJMbIG" },
    { id: "zvuk", name: "Звук", url: "https://zvuk.com/artist/212366710" },
    { id: "youtube-music", name: "YouTube Music", url: "https://music.youtube.com/channel/UCUs48M5pttyfopbjgLKSecw" },
    { id: "bandlink", name: "BandLink", url: "https://band.link/rostislavkhalikov" }
  ];

  const translations = {
    ru: {
      artistName: "Ростислав Халиков",
      navMusic: "Музыка", navNumbers: "Языком цифр", navLive: "Афиша", navScores: "Ноты",
      navAbout: "Об артисте", navContact: "Контакты",
      heroEyebrow: "Композитор · Пианист · Саундпродюсер",
      heroSlogan: "Музыка, которая говорит без слов",
      listenMusic: "Слушать музыку", livePreviewTitle: "Концертная афиша",
      numbersEyebrow: "Статистика", numbersTitle: "Языком цифр",
      listenersPerMonth: "слушателей в месяц", followers: "подписчиков",
      dataPending: "Данные уточняются", verifiedFrom: "Публичные данные",
      livePreviewText: "Следите за анонсом предстоящих концертов",
      viewLive: "Смотреть афишу →", scoresPreviewTitle: "Авторские ноты",
      scoresPreviewText: "Перейти в подтверждённый каталог произведений",
      viewScores: "Открыть ноты →", aboutPreviewTitle: "Ростислав Халиков",
      pressTitle: "Пресса", interviewTitle: "Интервью с Ростиславом Халиковым",
      interviewSubtitle: "Неоклассика под звёздным куполом",
      readInterview: "Читать интервью",
      readAbout: "Узнать больше →", musicTitle: "Музыкальный каталог",
      liveTitle: "Концертная афиша", upcomingTitle: "Предстоящие концерты",
      archiveTitle: "Архив концертов", scoresTitle: "Авторские ноты",
      contactTitle: "Связаться и сотрудничать",
      contactText: "Контактные данные для сотрудничества уточняются.",
      switchLanguage: "Сменить язык", subscribeTitle: "Будьте в курсе",
      subscribeText: "Подписка на рассылку", subscribeButton: "Хочу быть в курсе",
      subscribeInfo: "Получайте анонсы концертов и новых релизов Ростислава Халикова по электронной почте.",
      subscribeEmail: "Электронная почта", subscribeSending: "Отправляем…",
      subscribeSuccess: "Вы подписаны на рассылку. Спасибо!",
      subscribeInvalid: "Проверьте адрес электронной почты.",
      subscribeError: "Не удалось оформить подписку. Попробуйте ещё раз позже.",
      subscribeLocal: "Для отправки формы откройте сайт на сервере с поддержкой PHP.",
      noUpcoming: "Новые даты выступлений будут объявлены позже. Следите за обновлениями.",
      noResults: "Ничего не найдено", resetFilter: "Показать все",
      listen: "Слушать", choosePlatform: "Выбрать платформу",
      noSeparateLink: "Отдельная ссылка не указана. Переходите на общий профиль артиста.",
      album: "Альбом", ep: "EP", single: "Сингл",
      filterAll: "Все", filterAlbums: "Альбомы", filterEP: "EP", filterSingles: "Синглы",
      showMore: "Ещё", showLess: "Свернуть",
      releaseLabel: "Новый релиз", soundOn: "Включить звук", soundOff: "Выключить звук",
      audioUnavailable: "Не удалось воспроизвести аудиофайл.",
      free: "Бесплатно", paid: "Платно", preview: "Предпросмотр",
      download: "Скачать", purchase: "Приобрести",
      scoresUnavailable: "Ноты пока не добавлены. Доступен подтверждённый внешний каталог:",
      openCatalog: "Открыть каталог нот",
      noCatalogRecords: "Каталог скоро дополнится", externalPreview: "Предпросмотр",
      cancelled: "Отменён", confirmed: "Подтверждён",
      ticket: "Купить билеты", noTicket: "Билеты пока недоступны",
      albumsTitle: "Музыкальные альбомы",
      previousAlbum: "Предыдущий альбом", nextAlbum: "Следующий альбом",
      socialTitle: "Соц сети", vkName: "ВКонтакте",
      openMenu: "Открыть меню", closeMenu: "Закрыть меню", closeModal: "Закрыть",
      copyright: "© 2026 Rostislav Khalikov. Все права защищены."
    },
    en: {
      artistName: "Rostislav Khalikov",
      navMusic: "Music", navNumbers: "By the numbers", navLive: "Live", navScores: "Sheet Music",
      navAbout: "About", navContact: "Contact",
      heroEyebrow: "Composer · Pianist · Sound Producer",
      heroSlogan: "Music that speaks without words",
      listenMusic: "Listen to music", livePreviewTitle: "Concert schedule",
      numbersEyebrow: "Statistics", numbersTitle: "By the numbers",
      listenersPerMonth: "monthly listeners", followers: "followers",
      dataPending: "Data to be confirmed", verifiedFrom: "Public data",
      livePreviewText: "Stay tuned for upcoming concert announcements",
      viewLive: "View schedule →", scoresPreviewTitle: "Original sheet music",
      scoresPreviewText: "Visit the confirmed sheet music catalog",
      viewScores: "Open sheet music →", aboutPreviewTitle: "Rostislav Khalikov",
      pressTitle: "Press", interviewTitle: "Interview with Rostislav Khalikov",
      interviewSubtitle: "Neoclassical music under the starry dome",
      readInterview: "Read interview",
      readAbout: "Read more →", musicTitle: "Music catalog",
      liveTitle: "Concert schedule", upcomingTitle: "Upcoming concerts",
      archiveTitle: "Concert archive", scoresTitle: "Original sheet music",
      contactTitle: "Get in touch",
      contactText: "Contact details for collaboration are being confirmed.",
      switchLanguage: "Switch language", subscribeTitle: "Stay updated",
      subscribeText: "Newsletter", subscribeButton: "Keep me updated",
      subscribeInfo: "Get concert announcements and news about Rostislav Khalikov’s latest releases by email.",
      subscribeEmail: "Email address", subscribeSending: "Submitting…",
      subscribeSuccess: "Thank you for subscribing!",
      subscribeInvalid: "Please check your email address.",
      subscribeError: "We couldn’t complete your subscription. Please try again later.",
      subscribeLocal: "Open the site on a PHP-enabled server to submit this form.",
      noUpcoming: "New concert dates will be announced soon. Stay tuned.",
      noResults: "Nothing found", resetFilter: "Show all",
      listen: "Listen", choosePlatform: "Choose platform",
      noSeparateLink: "No separate link is available. Open the artist's general profile.",
      album: "Album", ep: "EP", single: "Single",
      filterAll: "All", filterAlbums: "Albums", filterEP: "EP", filterSingles: "Singles",
      showMore: "More", showLess: "Show less",
      releaseLabel: "New release", soundOn: "Turn sound on", soundOff: "Mute",
      audioUnavailable: "Could not play the audio file.",
      free: "Free", paid: "Paid", preview: "Preview",
      download: "Download", purchase: "Purchase",
      scoresUnavailable: "Sheet music is not added yet. The confirmed external catalog is available:",
      openCatalog: "Open sheet music catalog",
      noCatalogRecords: "Catalog coming soon", externalPreview: "Preview",
      cancelled: "Cancelled", confirmed: "Confirmed",
      ticket: "Buy tickets", noTicket: "Tickets unavailable",
      albumsTitle: "Music albums",
      previousAlbum: "Previous album", nextAlbum: "Next album",
      socialTitle: "Social media", vkName: "VK",
      openMenu: "Open menu", closeMenu: "Close menu", closeModal: "Close",
      copyright: "© 2026 Rostislav Khalikov. All rights reserved."
    }
  };

  const releases = [
    { id: "instrumental-pandemic", title: "Instrumental Pandemic", year: 2021, type: "ep", cover: "assets/covers/Instrumental Pandemic.jpg", description: { ru: "Инструментальное EP из пяти пьес, созданных в период пандемии.", en: "A five-track instrumental EP created during the pandemic period." }, links: {} },
    { id: "the-glory", title: "The Glory", year: 2023, type: "ep", cover: "assets/covers/The Glory.jpg", description: { ru: "Инструментальное EP из шести произведений в современной неоклассической стилистике.", en: "A six-track instrumental EP in a contemporary neoclassical style." }, links: {} },
    { id: "you-are-healer-and-magician", title: "Ты целитель и маг", year: 2023, type: "album", cover: "assets/covers/Ты целитель и маг.jpg", description: { ru: "Музыкально-речевой альбом из девяти произведений совместно с Анной Егоян.", en: "A nine-track musical and spoken-word album created with Anna Egoyan." }, links: {} },
    { id: "waiting-for-a-miracle", title: "Waiting For a Miracle", year: 2024, type: "album", cover: "assets/covers/waiting.jpg", description: { ru: "Инструментальный альбом из лирических фортепианных произведений.", en: "An instrumental album of lyrical piano compositions." }, links: {} },
    { id: "pianotherapy", title: "PianoTherapy", year: 2024, type: "ep", cover: "assets/covers/PianoTherapy.jpg", description: { ru: "EP из шести фортепианных миниатюр в стиле музыкального минимализма.", en: "A six-track EP of piano miniatures in a musical minimalism style." }, links: {} },
    { id: "winter-moments", title: "Winter Moments", year: 2024, type: "single", cover: "assets/covers/Winter Moments.jpg", description: { ru: "Инструментальный сингл о зимних настроениях и тихих переменах.", en: "An instrumental single about winter moods and quiet changes." }, links: {} },
    { id: "fly", title: "Fly", year: 2025, type: "single", cover: "assets/covers/Fly.jpg", description: { ru: "Инструментальный сингл с лёгким движением и ощущением полёта.", en: "An instrumental single with light motion and a feeling of flight." }, links: {} },
    { id: "november", title: "November", year: 2025, type: "single", cover: "assets/covers/November.jpg", description: { ru: "Осенний инструментальный сингл о тишине, воспоминании и переменах.", en: "An autumn instrumental single about silence, memory and change." }, links: {} },
    { id: "falling-snow", title: "Falling Snow", year: 2026, type: "single", cover: "assets/covers/Falling Snow.jpg", description: { ru: "Инструментальный сингл о тихом снежном пейзаже.", en: "An instrumental single inspired by a quiet snowy landscape." }, links: {} },
    { id: "miss-you", title: "Miss You", year: 2026, type: "single", cover: "assets/covers/Miss You.jpg", description: { ru: "Лирический инструментальный сингл о чувстве отсутствия.", en: "A lyrical instrumental single about absence and longing." }, links: {} },
    { id: "normandie", title: "Normandie", year: 2026, type: "single", cover: "assets/covers/Normandie.jpg", description: { ru: "Инструментальный сингл, посвящённый атмосфере Нормандии.", en: "An instrumental single inspired by the atmosphere of Normandy." }, links: {} },
    { id: "grace-of-love", title: "Grace of Love", year: 2026, type: "single", cover: "assets/covers/Grace of Love.jpg", description: { ru: "Инструментальный сингл о красоте и мягкости любви.", en: "An instrumental single about the beauty and tenderness of love." }, links: {} },
    { id: "sounds-of-october", title: "Sounds of October", year: 2026, type: "single", cover: "assets/covers/Sounds of October.jpg", description: { ru: "Инструментальный сингл о звуках и настроениях октября.", en: "An instrumental single about the sounds and moods of October." }, links: {} },
    { id: "ray-of-sunrise", title: "Ray of Sunrise", year: 2026, type: "single", cover: "assets/covers/Ray of Sunrise.jpg", description: { ru: "Инструментальный сингл о первом луче нового дня.", en: "An instrumental single about the first light of a new day." }, links: {} },
    { id: "touch-of-winter", title: "Touch of Winter", year: 2026, type: "single", cover: "assets/covers/Touch of Winter.jpg", description: { ru: "Инструментальный сингл о прикосновении зимы и её тихой энергии.", en: "An instrumental single about winter's touch and quiet energy." }, links: {} }
  ];

  // В исходном списке релизы одного года идут от ранних к поздним.
  const catalog = [...releases].reverse().sort((a, b) => b.year - a.year);
  const albums = catalog.filter((item) => item.type === "album" || item.type === "ep").slice(0, 5);

  const concerts = [
    { id: "piano-therapy-2025", title: "PIANO терапия", date: "2025-05-22", time: null, country: "Россия", city: "Москва", venue: "Московский планетарий", status: "confirmed", image: null, ticketUrl: null },
    { id: "star-souls-2025", title: "Звёздные души", date: "2025-09-05", time: null, country: "Россия", city: "Москва", venue: "", status: "confirmed", image: null, ticketUrl: null, partner: "Марией Меженной" },
    { id: "piano-therapy-2026", title: "Пиано терапия 2.0", date: "2026-04-15", time: null, country: "Россия", city: "Москва", venue: "Московский планетарий", status: "confirmed", image: null, ticketUrl: null }
  ];

  const scores = [];
  const scoresCatalogUrl = "https://khalikov.taplink.ws";
  const newsletterUrl = "subscribe.php";
  const youtubeUrl = "https://www.youtube.com/@RostislavKhalikov";

  const socialLinks = [
    { id: "vk", name: "ВКонтакте", url: "https://vk.com/rosti_kh" },
    { id: "instagram", name: "Instagram", url: "https://www.instagram.com/rosti_kh/" },
    { id: "youtube", name: "YouTube", url: youtubeUrl }
  ];
  const contactLinks = [];

  // ========================= ЛОГИКА ИНТЕРФЕЙСА =========================

  let currentLanguage = "ru";
  let musicFilter = "all";
  let scoreFilter = "all";
  let albumIndex = 0;
  let lastModalTrigger = null;

  try {
    const saved = localStorage.getItem("khalikov-language");
    if (saved === "en" || saved === "ru") currentLanguage = saved;
  } catch (_) {}

  const t = (key) => translations[currentLanguage][key] || translations.ru[key] || key;
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const externalAttrs = 'target="_blank" rel="noopener noreferrer"';

  function saveLanguage() {
    try { localStorage.setItem("khalikov-language", currentLanguage); } catch (_) {}
  }

  function typeLabel(type) {
    return type === "album" ? t("album") : type === "ep" ? t("ep") : t("single");
  }

  function artistName() {
    return artist.name[currentLanguage];
  }

  const albumCarousel = document.getElementById("album-carousel");
  const albumControls = albumCarousel.querySelector(".album-controls");
  const albumCovers = document.getElementById("album-covers");
  const albumDetails = document.getElementById("album-details");
  const albumListen = document.getElementById("album-listen");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pointerOverCarousel = false;
  let keyboardFocus = false;
  let carouselVisible = false;
  let albumTimer;

  albumCarousel.hidden = albums.length === 0;
  albumControls.hidden = albums.length < 2;
  albumCovers.innerHTML = albums.map((album) =>
    '<img src="' + escapeHtml(album.cover) + '" alt="">'
  ).join("");

  function renderAlbums() {
    albumDetails.innerHTML = albums.map((album) =>
      '<div><h3>' + escapeHtml(album.title) + '</h3>' +
      '<p class="album-meta">' + album.year + ' · ' + typeLabel(album.type) + '</p>' +
      '<p class="album-description">' + escapeHtml(album.description[currentLanguage]) + '</p></div>'
    ).join("");
    albumControls.querySelector('[data-album-step="-1"]').setAttribute("aria-label", t("previousAlbum"));
    albumControls.querySelector('[data-album-step="1"]').setAttribute("aria-label", t("nextAlbum"));
    showAlbum();
  }

  function showAlbum() {
    if (!albums.length) return;
    albums.forEach((_, index) => {
      const active = index === albumIndex;
      albumCovers.children[index].classList.toggle("active", active);
      albumDetails.children[index].classList.toggle("active", active);
      albumDetails.children[index].setAttribute("aria-hidden", String(!active));
    });
    albumListen.dataset.release = albums[albumIndex].id;
    document.getElementById("album-count").textContent = (albumIndex + 1) + " / " + albums.length;
  }

  function scheduleAlbum() {
    clearTimeout(albumTimer);
    const paused = reducedMotion.matches || pointerOverCarousel || keyboardFocus;
    albumDetails.setAttribute("aria-live", paused ? "polite" : "off");
    if (albums.length > 1 && carouselVisible && !paused && !document.hidden && !document.body.classList.contains("modal-open")) {
      albumTimer = setTimeout(() => changeAlbum(1), 3000);
    }
  }

  function changeAlbum(step) {
    if (albums.length < 2) return;
    albumCarousel.classList.add("sliding");
    albumCarousel.classList.toggle("reverse", step < 0);
    albumCovers.querySelector(".leaving")?.classList.remove("leaving");
    albumCovers.children[albumIndex].classList.add("leaving");
    albumIndex = (albumIndex + step + albums.length) % albums.length;
    showAlbum();
    scheduleAlbum();
  }

  if (albums.length > 1) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        carouselVisible = entry.isIntersecting;
        scheduleAlbum();
      }).observe(albumCarousel);
    } else {
      carouselVisible = true;
    }
    document.addEventListener("visibilitychange", scheduleAlbum);
    reducedMotion.addEventListener("change", scheduleAlbum);
    albumCarousel.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      pointerOverCarousel = true;
      scheduleAlbum();
    });
    albumCarousel.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "touch") return;
      pointerOverCarousel = false;
      scheduleAlbum();
    });
    albumCarousel.addEventListener("focusin", (event) => {
      if (document.body.classList.contains("modal-open")) return;
      keyboardFocus = event.target.matches(":focus-visible");
      scheduleAlbum();
    });
    albumCarousel.addEventListener("focusout", (event) => {
      if (albumCarousel.contains(event.relatedTarget) || document.body.classList.contains("modal-open")) return;
      keyboardFocus = false;
      scheduleAlbum();
    });
  }

  albumControls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-album-step]");
    if (button) changeAlbum(Number(button.dataset.albumStep));
  });

  albumCarousel.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    albumControls.querySelector('[data-album-step="' + step + '"]').focus();
    changeAlbum(step);
  });

  function setupReleaseAudio() {
    const section = document.getElementById("new-release");
    const audio = document.getElementById("release-audio");
    const soundButton = document.getElementById("release-sound");
    const soundLabel = document.getElementById("sound-label");
    const status = document.getElementById("release-status");

    function updateSound() {
      const enabled = !audio.paused && !audio.ended;
      soundButton.classList.toggle("sound-on", enabled);
      soundLabel.dataset.i18n = enabled ? "soundOff" : "soundOn";
      soundLabel.textContent = t(soundLabel.dataset.i18n);
    }

    audio.addEventListener("play", updateSound);
    audio.addEventListener("pause", updateSound);
    audio.addEventListener("ended", updateSound);
    soundButton.addEventListener("click", async () => {
      status.hidden = true;
      if (!audio.paused) {
        audio.pause();
        return;
      }
      try {
        await audio.play();
      } catch (error) {
        if (error.name !== "AbortError") status.hidden = false;
        updateSound();
      }
    });

    new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .5) audio.pause();
    }, { threshold: .5 }).observe(section);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) audio.pause();
    });
    window.addEventListener("pagehide", () => audio.pause());
  }

  function renderMusicFilters() {
    const filters = [
      ["all", t("filterAll")], ["album", t("filterAlbums")],
      ["ep", t("filterEP")], ["single", t("filterSingles")]
    ];
    document.getElementById("music-filters").innerHTML = filters.map(([value, label]) =>
      '<button class="filter-button' + (musicFilter === value ? " active" : "") + '" type="button" data-music-filter="' + value + '" aria-pressed="' + (musicFilter === value) + '">' +
      escapeHtml(label) + '</button>'
    ).join("");
  }

  function releaseLinks(release) {
    return Object.keys(release.links || {}).map((platformId) => {
      const platform = platforms.find((item) => item.id === platformId);
      return platform ? { name: platform.name, url: release.links[platformId] } : null;
    }).filter(Boolean);
  }

  function openPlatformModal(release, trigger) {
    const links = releaseLinks(release);
    if (links.length === 1) {
      window.open(links[0].url, "_blank", "noopener,noreferrer");
      return;
    }
    openModal(
      '<h2 id="modal-title">' + escapeHtml(release.title) + '</h2>' +
      '<p>' + t("noSeparateLink") + '</p>' +
      '<div class="modal-links">' +
      platforms.map((item) => '<a href="' + escapeHtml(item.url) + '" ' + externalAttrs + '>' + escapeHtml(item.name) + '</a>').join("") +
      '</div>',
      trigger
    );
  }

  const musicGrid = document.getElementById("music-grid");
  const musicMore = document.getElementById("music-more");

  function updateMusicRows() {
    const columns = Number(getComputedStyle(musicGrid).getPropertyValue("--music-columns"));
    const limit = columns * 2;
    const expanded = musicMore.getAttribute("aria-expanded") === "true";
    const cards = musicGrid.querySelectorAll(".music-card");
    cards.forEach((card, index) => {
      card.hidden = !expanded && index >= limit;
    });
    musicMore.hidden = cards.length <= limit;
    musicMore.textContent = t(expanded ? "showLess" : "showMore");
  }

  musicMore.addEventListener("click", () => {
    const expanding = musicMore.getAttribute("aria-expanded") === "false";
    const firstHidden = musicGrid.querySelector(".music-card[hidden]");
    musicMore.setAttribute("aria-expanded", String(expanding));
    updateMusicRows();
    if (expanding) {
      firstHidden.querySelector("button").focus({ preventScroll: true });
      firstHidden.scrollIntoView({ block: "start" });
    } else {
      musicMore.scrollIntoView({ block: "nearest" });
    }
  });

  new ResizeObserver(updateMusicRows).observe(musicGrid);

  function renderMusic() {
    renderMusicFilters();
    const items = musicFilter === "all" ? catalog : catalog.filter((item) => item.type === musicFilter);
    if (!items.length) {
      musicGrid.innerHTML = '<div class="empty-state"><p>' + t("noResults") + '</p><button class="button button-dark" type="button" data-reset-music>' + t("resetFilter") + '</button></div>';
      musicMore.hidden = true;
      return;
    }
    musicGrid.innerHTML = items.map((item) =>
      '<article class="music-card">' +
      '<img class="music-cover" loading="lazy" src="' + escapeHtml(item.cover) + '" alt="' + escapeHtml(item.title) + '">' +
      '<div class="music-card-body"><h3>' + escapeHtml(item.title) + '</h3>' +
      '<p class="music-card-meta">' + item.year + ' · ' + typeLabel(item.type) + '</p>' +
      '<p class="music-card-description">' + escapeHtml(item.description[currentLanguage]) + '</p>' +
      '<button class="card-button" type="button" data-release="' + escapeHtml(item.id) + '">' + t("listen") + '</button></div></article>'
    ).join("");
    updateMusicRows();
  }

  function renderConcerts() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const upcoming = [];
    const archive = [];

    concerts.forEach((concert) => {
      const date = new Date(concert.date + "T00:00:00");
      if (concert.status !== "cancelled" && date >= today) upcoming.push(concert);
      else archive.push(concert);
    });

    const upcomingContainer = document.getElementById("upcoming-concerts");
    const subscribeButton = '<button class="button button-light" type="button" data-subscribe aria-haspopup="dialog">' +
      t("subscribeTitle") + '</button>';
    upcomingContainer.innerHTML = upcoming.length
      ? upcoming.map(concertCard).join("") + subscribeButton
      : '<div class="empty-state"><p>' + t("noUpcoming") + '</p>' + subscribeButton + '</div>';
    archive.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    document.getElementById("concert-archive").innerHTML =
      archive.length ? archive.map(concertCard).join("") :
      '<div class="empty-state"><p>' + t("noResults") + '</p></div>';
  }

  function formatDate(dateString) {
    const date = new Date(dateString + "T00:00:00");
    return {
      day: new Intl.DateTimeFormat(currentLanguage === "ru" ? "ru-RU" : "en-US", { day: "2-digit" }).format(date),
      month: new Intl.DateTimeFormat(currentLanguage === "ru" ? "ru-RU" : "en-US", { month: "short" }).format(date),
      year: date.getFullYear()
    };
  }

  function concertCard(concert) {
    const date = formatDate(concert.date);
    const partner = concert.partner
      ? (currentLanguage === "ru" ? " · совместно с " : " · with ") + concert.partner
      : "";
    const statusText = concert.status === "cancelled" ? t("cancelled") : t("confirmed");
    const ticket = concert.status !== "cancelled" && concert.ticketUrl
      ? '<a class="text-link" href="' + escapeHtml(concert.ticketUrl) + '" ' + externalAttrs + '>' + t("ticket") + '</a>'
      : "";
    return '<article class="concert-card"><div class="concert-date"><strong>' + date.day + '</strong><span>' + escapeHtml(date.month) + ' ' + date.year + '</span></div>' +
      '<div><h4>' + escapeHtml(concert.title) + '</h4>' +
      '<p>' + escapeHtml(concert.city) + (concert.venue ? ", " + escapeHtml(concert.venue) : "") + partner + '</p>' +
      (concert.time ? '<p>' + escapeHtml(concert.time) + '</p>' : "") +
      '<span class="concert-status">' + statusText + '</span>' + ticket + '</div></article>';
  }

  function renderScoreFilters() {
    const filters = [["all", t("filterAll")], ["free", t("free")], ["paid", t("paid")]];
    document.getElementById("score-filters").innerHTML = filters.map(([value, label]) =>
      '<button class="filter-button' + (scoreFilter === value ? " active" : "") + '" type="button" data-score-filter="' + value + '" aria-pressed="' + (scoreFilter === value) + '">' +
      escapeHtml(label) + '</button>'
    ).join("");
  }

  function renderScores() {
    renderScoreFilters();
    const items = scoreFilter === "all" ? scores : scores.filter((item) => item.availability === scoreFilter);
    const grid = document.getElementById("scores-grid");
    if (!items.length) {
      grid.innerHTML = '<div class="empty-state"><p>' + t("scoresUnavailable") + '</p>' +
        '<a class="button button-dark" href="' + escapeHtml(scoresCatalogUrl) + '" ' + externalAttrs + '>' + t("openCatalog") + '</a></div>';
    } else {
      grid.innerHTML = items.map((item) => {
        const preview = item.previewUrl ? '<button type="button" data-score-preview="' + escapeHtml(item.id) + '">' + t("preview") + '</button>' : "";
        const action = item.availability === "free"
          ? (item.pdfUrl ? '<a href="' + escapeHtml(item.pdfUrl) + '" download>' + t("download") + '</a>' : "")
          : (item.purchaseUrl ? '<a href="' + escapeHtml(item.purchaseUrl) + '" ' + externalAttrs + '>' + t("purchase") + '</a>' : "");
        return '<article class="score-card"><img src="' + escapeHtml(item.cover || "assets/covers/cover-placeholder.svg") + '" alt="' + escapeHtml(item.title) + '">' +
          '<div><h3>' + escapeHtml(item.title) + '</h3><p class="score-meta">' + escapeHtml(artistName()) +
          (item.instrument ? " · " + escapeHtml(item.instrument) : "") +
          (item.level ? " · " + escapeHtml(item.level) : "") +
          (item.format ? " · " + escapeHtml(item.format) : "") +
          '</p><div class="score-actions">' + preview + action + '</div></div></article>';
      }).join("");
    }
  }

  function openSubscriptionModal(trigger) {
    openModal(
      '<h2 id="modal-title">' + t("subscribeText") + '</h2>' +
      '<p>' + t("subscribeInfo") + '</p>' +
      '<form class="subscribe-form" action="' + escapeHtml(newsletterUrl) + '" method="post">' +
      '<label for="subscribe-email">' + t("subscribeEmail") + '</label>' +
      '<input id="subscribe-email" type="email" name="email" autocomplete="email" maxlength="254" required>' +
      '<button class="button button-dark" type="submit">' + t("subscribeButton") + '</button>' +
      '</form><p class="subscribe-status" role="status"></p>',
      trigger
    );
    const form = document.querySelector(".subscribe-form");
    const email = form.elements.email;
    const submit = form.querySelector("button");
    const status = document.querySelector(".subscribe-status");
    email.focus();

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (submit.disabled) return;
      if (location.protocol === "file:") {
        status.textContent = t("subscribeLocal");
        return;
      }
      status.textContent = "";
      submit.disabled = true;
      email.readOnly = true;
      submit.textContent = t("subscribeSending");
      try {
        const response = await fetch(form.action, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.value.trim() })
        });
        if (response.status === 422) {
          status.textContent = t("subscribeInvalid");
          email.focus();
        } else if (response.ok && (await response.json()).subscribed === true) {
          form.hidden = true;
          status.textContent = t("subscribeSuccess");
          if (form.isConnected) document.querySelector(".modal-close").focus();
        } else {
          status.textContent = t("subscribeError");
        }
      } catch {
        status.textContent = t("subscribeError");
      } finally {
        submit.disabled = false;
        email.readOnly = false;
        submit.textContent = t("subscribeButton");
      }
    });
  }

  function renderNumbers() {
    const yandexLabel = t("listenersPerMonth");
    const spotifyLabel = t("listenersPerMonth");
    const followersLabel = t("followers");
    const pendingLabel = t("dataPending");
    const verifiedLabel = t("verifiedFrom");
    const stats = [
      { name: "Яндекс Музыка", value: "1 047 044", label: yandexLabel, featured: true, status: verifiedLabel },
      { name: "Spotify", value: "33 036", label: spotifyLabel, featured: false, status: verifiedLabel },
      { name: "Spotify", value: "766", label: followersLabel, featured: false, status: t("followers") },
      { name: "Apple Music", value: "—", label: pendingLabel, featured: false, status: pendingLabel },
      { name: "Звук", value: "—", label: pendingLabel, featured: false, status: pendingLabel },
      { name: "YouTube Music", value: "—", label: pendingLabel, featured: false, status: pendingLabel }
    ];
    document.getElementById("numbers-grid").innerHTML = stats.map((item) =>
      '<article class="number-card' + (item.featured ? " featured" : "") + '">' +
      '<h3>' + escapeHtml(item.name) + '</h3>' +
      '<div><p class="number-value">' + escapeHtml(item.value) + '</p>' +
      '<p class="number-label">' + escapeHtml(item.label) + '</p></div>' +
      '<span class="number-status">' + escapeHtml(item.status) + '</span></article>'
    ).join("");
  }

  function renderAbout() {
    const paragraphs = currentLanguage === "ru"
      ? [
          "Ростислав Халиков — композитор, пианист и саундпродюсер, работающий на пересечении современной неоклассики и музыкального минимализма.",
          "Классическое музыкальное образование, многолетний сценический опыт и сотрудничество с артистами различных жанров сформировали его индивидуальный творческий подход.",
          "С 2023 года Ростислав активно развивает авторский инструментальный проект, объединяя выразительность фортепианной музыки, атмосферные аранжировки и эмоциональную глубину."
        ]
      : [
          "Rostislav Khalikov is a composer, pianist and sound producer whose work explores contemporary neoclassical music and musical minimalism.",
          "His classical training, extensive performing experience and collaborations with artists across different genres have shaped his distinctive creative approach.",
          "Since 2023, Rostislav has been actively developing his instrumental music project, combining expressive piano melodies, atmospheric arrangements and emotional depth."
        ];
    document.getElementById("about-text").innerHTML =
      paragraphs.map((text) => "<p>" + escapeHtml(text) + "</p>").join("") +
      '<div class="press-block">' +
      '<p class="eyebrow">' + escapeHtml(t("pressTitle")) + '</p>' +
      '<h3>' + escapeHtml(t("interviewTitle")) + '</h3>' +
      '<p>' + escapeHtml(t("interviewSubtitle")) + '</p>' +
      '<a class="button button-light" href="https://ubazaar.ru/intervyu-s-rostislavom-halikovym-neoklassika-pod-zvyozdnym-kupolom/" ' + externalAttrs + '>' +
      escapeHtml(t("readInterview")) + '</a>' +
      '</div>';
  }

  function renderLinks() {
    document.getElementById("link-bio-actions").innerHTML =
      '<a href="#music">' + t("navMusic") + '</a>' +
      '<a href="#live">' + t("navLive") + '</a>' +
      '<a href="#scores">' + t("navScores") + '</a>' +
      '<a href="' + escapeHtml(youtubeUrl) + '" ' + externalAttrs + '>YouTube</a>' +
      '<a href="#contact">' + t("navContact") + '</a>';
  }

  function renderContactsAndFooter() {
    document.getElementById("contact-links").innerHTML = contactLinks.length
      ? contactLinks.map((link) => '<a href="' + escapeHtml(link.url) + '" ' + (link.external ? externalAttrs : "") + '>' + escapeHtml(link.name) + '</a>').join("")
      : "";
    document.getElementById("footer-platforms").innerHTML =
      platforms.map((item) => '<a href="' + escapeHtml(item.url) + '" ' + externalAttrs + '>' + escapeHtml(item.name) + '</a>').join("");
    const socialMarkup = socialLinks.map((item) =>
      '<a href="' + escapeHtml(item.url) + '" ' + externalAttrs + '>' +
      escapeHtml(item.id === "vk" ? t("vkName") : item.name) + '</a>'
    ).join("");
    document.getElementById("social-links").innerHTML = socialMarkup;
    document.getElementById("footer-social").innerHTML = socialMarkup;
    document.getElementById("copyright").textContent = t("copyright");
  }

  function openModal(content, trigger) {
    if (document.getElementById("modal").classList.contains("open")) return;
    lastModalTrigger = trigger || document.activeElement;
    document.getElementById("modal-content").innerHTML = content;
    const modal = document.getElementById("modal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    scheduleAlbum();
    const closeButton = modal.querySelector(".modal-close");
    closeButton.focus();
  }

  function closeModal() {
    const modal = document.getElementById("modal");
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (lastModalTrigger && typeof lastModalTrigger.focus === "function") lastModalTrigger.focus();
    document.body.classList.remove("modal-open");
    scheduleAlbum();
  }

  function trapModalFocus(event) {
    if (event.key !== "Tab") return;
    const modal = document.getElementById("modal");
    if (!modal.classList.contains("open")) return;
    const focusable = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter((element) => !element.closest("[hidden]"));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  function applyLanguage() {
    document.documentElement.lang = currentLanguage;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      element.textContent = t(key);
    });
    document.querySelectorAll("[data-lang]").forEach((element) => {
      element.classList.toggle("active", element.dataset.lang === currentLanguage);
    });
    const menuToggle = document.querySelector(".menu-toggle");
    menuToggle.setAttribute("aria-label", t(menuToggle.getAttribute("aria-expanded") === "true" ? "closeMenu" : "openMenu"));
    document.querySelector(".modal-close").setAttribute("aria-label", t("closeModal"));
    renderAlbums();
    scheduleAlbum();
    renderMusic();
    renderConcerts();
    renderScores();
    renderNumbers();
    renderAbout();
    renderLinks();
    renderContactsAndFooter();
  }

  function toggleLanguage() {
    currentLanguage = currentLanguage === "ru" ? "en" : "ru";
    saveLanguage();
    applyLanguage();
  }

  function setupNavigation() {
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.getElementById("primary-nav");

    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      menuToggle.setAttribute("aria-label", t(open ? "openMenu" : "closeMenu"));
      nav.classList.toggle("open", !open);
    });

    nav.addEventListener("click", (event) => {
      if (event.target.matches("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", t("openMenu"));
        nav.classList.remove("open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (nav.classList.contains("open")) {
          nav.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.setAttribute("aria-label", t("openMenu"));
          menuToggle.focus();
        }
      }
    });

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const observer = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll(".nav a").forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" }) : null;
    sections.forEach((section) => observer && observer.observe(section));
  }

  document.addEventListener("click", (event) => {
    const musicFilterButton = event.target.closest("[data-music-filter]");
    if (musicFilterButton) {
      musicFilter = musicFilterButton.dataset.musicFilter;
      musicMore.setAttribute("aria-expanded", "false");
      renderMusic();
      return;
    }
    const scoreFilterButton = event.target.closest("[data-score-filter]");
    if (scoreFilterButton) {
      scoreFilter = scoreFilterButton.dataset.scoreFilter;
      renderScores();
      return;
    }
    const releaseButton = event.target.closest("[data-release]");
    if (releaseButton) {
      const release = releases.find((item) => item.id === releaseButton.dataset.release);
      if (release) openPlatformModal(release, releaseButton);
      return;
    }
    if (event.target.closest("[data-reset-music]")) {
      musicFilter = "all";
      musicMore.setAttribute("aria-expanded", "false");
      renderMusic();
      return;
    }
    const subscribeButton = event.target.closest("[data-subscribe]");
    if (subscribeButton) { openSubscriptionModal(subscribeButton); return; }
    if (event.target.closest("[data-modal-close]")) { closeModal(); return; }
  });

  document.getElementById("language-switch").addEventListener("click", toggleLanguage);
  document.getElementById("footer-language").addEventListener("click", toggleLanguage);
  document.getElementById("modal").addEventListener("keydown", trapModalFocus);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  setupNavigation();
  applyLanguage();
  setupReleaseAudio();

  if (window.location.hash === "#links") {
    requestAnimationFrame(() => document.getElementById("links").scrollIntoView());
  }
})();
