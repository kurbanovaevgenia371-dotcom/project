
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const body = document.body;


  const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  $$(".nav-links a, .drawer-links a").forEach(function (a) {
    const same = a.getAttribute("href").toLowerCase() === currentFile;
    a.classList.toggle("active", same);
    if (same) a.setAttribute("aria-current", "page");
  });

  const burger = $("[data-open-menu]");

  function openMenu() {
    body.classList.add("menu-open", "no-scroll");
    if (burger) burger.setAttribute("aria-expanded", "true");
  }
  function closeMenu() {
    body.classList.remove("menu-open");
    if (burger) burger.setAttribute("aria-expanded", "false");
    unlockScrollIfFree();
  }

  $$("[data-open-menu]").forEach((b) => b.addEventListener("click", openMenu));
  $$("[data-close-menu]").forEach((b) => b.addEventListener("click", closeMenu));
  $$(".drawer-links a").forEach((a) => a.addEventListener("click", closeMenu));

  
  window.addEventListener("resize", function () {
    if (window.innerWidth > 750) closeMenu();
  });


  const searchInput = $("#searchInput");
  const searchBox = $("#searchBox");
  const searchResults = $("#searchResults");
  const address = "500 Terry A Francois Blvd, San Francisco, CA 94158, USA";
  const subtitle = "Create a blog post subtitle that summarizes your post in a few short, punchy sentences and entices your audience to continue reading.";


  const searchEvents = [
    ["Thanksgiving", "thanksgiving.html", "July 12, 2023", address],
    ["October Fall Fest", "fall-fest.html", "July 13, 2023", address],
    ["Columbus Day", "columbus-day.html", "July 12, 2023", address],
    ["Online STEM Week", "stem-week.html", "July 13, 2023", "Online Event"],
    ["PTA Online Conferences", "pta-conferences.html", "July 13, 2023", "Online Event"]
  ];

  
  const searchPosts = [
    ["Learning at Home Effectively", "learning.html", "2e2a49_aff1baf461024edca73e0e44d1b759c4~mv2.jpg"],
    ["Get to Know Your Teachers", "teachers.html", "2e2a49_2645b6d10a65444dbcf5bb29203b90b1~mv2.jpg"],
    ["The New Safety Regulations", "safety.html", "2e2a49_1ad13a5abd604cf7af35654a231cdbc7~mv2.jpg"],
    ["Student Council Election Updates", "council.html", "2e2a49_5aedccdaa9e84d8e84731c1274267c6a~mv2.jpg"],
    ["Registration for Science Fair Is Now Open", "science-fair.html", "2e2a49_d83f1c32c7064317b0a53e2798fbf1cc~mv2.jpg"],
    ["Back to School - All You Need to Know", "back-to-school.html", "2e2a49_8282f048c1f24b16ba876fecc65cf664~mv2.jpg"]
  ];

  function openSearch() {
    body.classList.add("search-open", "no-scroll");
    renderResults();
    setTimeout(() => searchInput && searchInput.focus(), 50);
  }
  function closeSearch() {
    body.classList.remove("search-open");
    unlockScrollIfFree();
  }

  function renderResults(showAll) {
    const q = searchInput.value.trim().toLowerCase();
    searchBox.classList.toggle("has-text", q.length > 0);
    const max = showAll === true ? 99 : 3;
    const ev = searchEvents.filter((e) => (e[0] + " " + e[3]).toLowerCase().includes(q));
    const po = searchPosts.filter((p) => (p[0] + " " + subtitle).toLowerCase().includes(q));
    if (!ev.length && !po.length) {
      searchResults.innerHTML = '<p class="search-empty">No results found.</p>';
      return;
    }
    let html = "";
    if (ev.length) {
      html += '<h2>Events</h2><div class="search-grid">' + ev.slice(0, max).map((e) =>
        '<div><a class="search-title" href="' + e[1] + '">' + e[0] + '</a><p class="search-text">' + e[2] + "\n" + e[3] + "</p></div>"
      ).join("") + "</div>";
    }
    if (po.length) {
      html += '<h2>Blog Posts</h2><div class="search-grid">' + po.slice(0, max).map((p) =>
        '<div class="search-post"><img src="https://static.wixstatic.com/media/' + p[2] + "/v1/fill/w_164,h_164,al_c,q_80,enc_auto/" + p[2] + '" alt=""><div><a class="search-title" href="' + p[1] + '">' + p[0] + '</a><p class="search-text">' + subtitle + "</p></div></div>"
      ).join("") + "</div>";
    }
    if (ev.length > max || po.length > max) {
      html += '<button type="button" class="search-all">Show All Results</button>';
    }
    searchResults.innerHTML = html;
    const all = $(".search-all", searchResults);
    if (all) all.addEventListener("click", () => renderResults(true));
  }

  $$("[data-open-search]").forEach((b) => b.addEventListener("click", openSearch));
  $$("[data-close-search]").forEach((b) => b.addEventListener("click", closeSearch));
  if (searchInput) searchInput.addEventListener("input", renderResults);
  const clearBtn = $("#searchClear");
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      searchInput.value = "";
      renderResults();
      searchInput.focus();
    });
  }

  
  const loginMsg = $("#loginMsg");

  function openLogin() {
    closeMenu();
    body.classList.add("modal-open", "no-scroll");
    const email = $("#loginEmail");
    setTimeout(() => email && email.focus(), 50);
  }
  function closeLogin() {
    body.classList.remove("modal-open");
    unlockScrollIfFree();
  }

  $$("[data-open-login]").forEach((b) => b.addEventListener("click", openLogin));
  $$("[data-close-login]").forEach((b) => b.addEventListener("click", closeLogin));
  const loginModal = $("#loginModal");
  if (loginModal) {
    loginModal.addEventListener("click", function (e) {
      if (e.target === loginModal) closeLogin();
    });
  }

  const loginForm = $("#loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = $("#loginEmail").value.trim();
      const pass = $("#loginPass").value;
      loginMsg.classList.remove("ok");

      if (!isEmail(email)) {
        loginMsg.textContent = "Please enter a valid email address.";
        return;
      }
      if (pass.length < 6) {
        loginMsg.textContent = "Password must be at least 6 characters.";
        return;
      }

      loginMsg.classList.add("ok");
      loginMsg.textContent = "Welcome back! (demo, no real account system)";
      loginForm.reset();
    });
  }

  const signupForm = $("#signupForm");
  if (signupForm) {
    const msg = $("#signupMsg");
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.textContent = "";
      if (!$$("[data-error]", signupForm).map(checkField).every(Boolean)) return;

      msg.classList.add("ok");
      msg.textContent = "Thanks for submitting!";
      signupForm.reset();
    });
  }


  const contactForm = $("#contactForm");
  if (contactForm) {
    const msg = $("#contactMsg");
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.classList.remove("ok");

      if (!$("#cfFirst").value.trim() || !$("#cfLast").value.trim()) {
        msg.textContent = "Please enter your first and last name.";
        return;
      }
      if (!isEmail($("#cfEmail").value.trim())) {
        msg.textContent = "Please enter a valid email address.";
        return;
      }

      msg.classList.add("ok");
      msg.textContent = "Thanks for submitting!";
      contactForm.reset();
    });
  }


  const safetyModal = $("#safetyModal");
  const safetyForm = $("#safetyForm");


  function openSafety() {
    safetyForm.reset();
    $("#safetyMsg").textContent = "";
    body.classList.add("safety-open", "no-scroll");
  }
  function closeSafety() {
    body.classList.remove("safety-open");
    unlockScrollIfFree();
  }

  function checkField(f) {
    const inputs = $$("input", f);
    let ok = inputs.some((i) => i.checked);
    if (inputs[0].type !== "radio" && inputs[0].type !== "checkbox") {
      const v = inputs[0].value.trim();
      ok = inputs[0].type === "email" ? isEmail(v) : v !== "";
    }
    f.classList.toggle("invalid", !ok);
    return ok;
  }


  $$("[data-error]").forEach(function (f) {
    f.addEventListener("focusout", function (e) {
      if (!f.contains(e.relatedTarget)) checkField(f);
    });
    f.addEventListener("input", function () {
      if (f.classList.contains("invalid")) checkField(f);
    });
  });

  if (safetyForm) {
    const fields = $$("[data-error]", safetyForm);
    const dates = $$(".sm-date input", safetyForm);
    const msg = $("#safetyMsg");

    $$("[data-open-safety]").forEach((b) => b.addEventListener("click", openSafety));
    $$("[data-close-safety]").forEach((b) => b.addEventListener("click", closeSafety));
    safetyModal.addEventListener("click", function (e) {
      if (e.target === safetyModal) closeSafety();
    });

    
    dates.forEach(function (i) {
      i.addEventListener("focus", function () {
        i.type = "date";
        try { i.showPicker(); } catch (err) {}
      });
      i.addEventListener("blur", function () {
        if (!i.value) i.type = "text";
      });
    });

    
    safetyForm.addEventListener("reset", function () {
      fields.forEach((f) => f.classList.remove("invalid"));
      dates.forEach((i) => (i.type = "text"));
    });

    safetyForm.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.textContent = "";
      if (!fields.map(checkField).every(Boolean)) return;

      
      msg.textContent = "Thanks for submitting!";
      safetyForm.reset();
    });
  }

  
  const igModal = $("#igModal");
  const igLinks = $$(".insta-grid a");
  let igIndex = 0;

  function showPhoto(i) {
    const img = igLinks[i].querySelector("img");
    igIndex = i;
    $("#igPhoto").src = img.src;
    $("#igPhoto").alt = img.alt;
    $(".ig-prev").style.visibility = i > 0 ? "" : "hidden";
    $(".ig-next").style.visibility = i < igLinks.length - 1 ? "" : "hidden";
  }
  function closeIg() {
    body.classList.remove("ig-open");
    unlockScrollIfFree();
  }

  if (igModal) {
    $("#igDate").textContent = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    igLinks.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        showPhoto(i);
        body.classList.add("ig-open", "no-scroll");
      });
    });
    $(".ig-prev").addEventListener("click", () => showPhoto(igIndex - 1));
    $(".ig-next").addEventListener("click", () => showPhoto(igIndex + 1));
    igModal.addEventListener("click", function (e) {
      if (e.target === igModal || e.target.closest(".ig-close")) closeIg();
    });
  }

  const waiting = $$("main *, footer *").filter((el) => getComputedStyle(el).animationPlayState === "paused");
  if ("IntersectionObserver" in window) {
    const watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("shown");
          watcher.unobserve(entry.target);
        }
      });
    });
    waiting.forEach((el) => watcher.observe(el));
  } else {
    waiting.forEach((el) => el.classList.add("shown"));
  }


  const shareLinks = {
    facebook: "https://www.facebook.com/sharer/sharer.php?u=",
    x: "https://x.com/intent/post?url=",
    linkedin: "https://www.linkedin.com/sharing/share-offsite/?url="
  };
  $$("[data-share]").forEach(function (b) {
    b.addEventListener("click", function () {

      const url = new URL(b.dataset.url || "", location.href).href;
      if (b.dataset.share === "link") {
        if (navigator.clipboard) navigator.clipboard.writeText(url);
        b.classList.add("copied");
        setTimeout(() => b.classList.remove("copied"), 2000);
        return;
      }
      window.open(shareLinks[b.dataset.share] + encodeURIComponent(url), "_blank", "noopener");
    });
  });

  $$("button.post-like").forEach(function (b) {
    b.addEventListener("click", function () {
      const count = b.querySelector("span");
      const liked = b.classList.toggle("liked");
      count.textContent = (parseInt(count.textContent, 10) || 0) + (liked ? 1 : -1) || "";
      b.classList.toggle("pop", liked);
    });
  });

  const postMenu = $(".bp-menu");
  const shareModal = $("#shareModal");
  const viewer = $("#imgViewer");

  function closePostMenu() {
    if (!postMenu) return;
    postMenu.classList.remove("open");
    $(".bp-more").setAttribute("aria-expanded", "false");
  }
  function closeShare() {
    body.classList.remove("share-open");
    unlockScrollIfFree();
  }
  function closeViewer() {
    body.classList.remove("viewer-open");
    if (document.fullscreenElement) document.exitFullscreen();
    unlockScrollIfFree();
  }

  if (postMenu) {
    $(".bp-more").addEventListener("click", function (e) {
      e.stopPropagation();
      this.setAttribute("aria-expanded", postMenu.classList.toggle("open"));
    });
    document.addEventListener("click", closePostMenu);

    $("[data-open-share]").addEventListener("click", function () {
      body.classList.add("share-open", "no-scroll");
    });
    shareModal.addEventListener("click", function (e) {
      if (e.target === shareModal || e.target.closest(".sp-close")) closeShare();
    });
  }

  if (viewer) {
    const photo = $(".bp-img img");
    $(".bp-img").addEventListener("click", function () {
      $("#ivPhoto").src = bigSrc(photo.src);
      $("#ivPhoto").alt = photo.alt;
      body.classList.add("viewer-open", "no-scroll");
    });
    $(".iv-close").addEventListener("click", closeViewer);
    $(".iv-full").addEventListener("click", function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (viewer.requestFullscreen) viewer.requestFullscreen();
    });
  }


  const rsvpForm = $("#rsvpForm");
  if (rsvpForm) {
    const events = {
      "thanksgiving": ["Thanksgiving", "Jul 12, 2035, 7:00 AM – Jul 13, 2035, 8:00 PM", "Ridgeview Middle School", "20350712T140000Z/20350714T030000Z"],
      "columbus-day": ["Columbus Day", "Jul 12, 2035, 7:00 AM – 4:00 PM", "Ridgeview Middle School", "20350712T140000Z/20350712T230000Z"],
      "stem-week": ["Online STEM Week", "Jul 12, 2035, 6:00 PM", "Online Event", "20350713T010000Z/20350713T050000Z"],
      "fall-fest": ["October Fall Fest", "Jul 12, 2035, 7:00 PM", "Ridgeview Middle School", "20350713T020000Z/20350713T060000Z"],
      "pta-conferences": ["PTA Online Conferences", "Jul 12, 2035, 8:00 PM", "Online Event", "20350713T030000Z/20350713T070000Z"]
    };
    let slug = new URLSearchParams(location.search).get("event");
    if (!events[slug]) slug = "thanksgiving";
    const [name, when, where, dates] = events[slug];
    const place = where === "Online Event" ? "" : "500 Terry A Francois Blvd, San Francisco, CA 94158, USA";
    const fields = $$("[data-error]", rsvpForm);

    $("#rsvpTitle").textContent = name;
    $("#rsvpWhen").textContent = when;
    $("#rsvpWhere").textContent = where;
    $$("#rsvpDone [data-share]").forEach((b) => (b.dataset.url = slug + ".html"));

    
    $("#calGoogle").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(name) + "&dates=" + dates + "&location=" + encodeURIComponent(place);
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Ridgeview Middle School//Events//EN",
      "BEGIN:VEVENT",
      "UID:" + slug + "@ridgeview",
      "DTSTAMP:" + dates.split("/")[0],
      "DTSTART:" + dates.split("/")[0],
      "DTEND:" + dates.split("/")[1],
      "SUMMARY:" + name,
      "LOCATION:" + place.replace(/,/g, "\\,"),
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    $$("#calOutlook, #calIcal").forEach(function (a) {
      a.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
      a.download = slug + ".ics";
    });

    $("#rsvpCal").addEventListener("click", function () {
      const open = this.getAttribute("aria-expanded") !== "true";
      this.setAttribute("aria-expanded", open);
      $("#rsvpCalLinks").hidden = !open;
    });

    rsvpForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const bad = fields.filter((f) => !checkField(f));
      if (bad.length) {
        $("input", bad[0]).focus();
        return;
      }
      
      $("#rsvp").hidden = true;
      $("#rsvpDone").hidden = false;
      document.title = "Thank You | Ridgeview Middle School";
      window.scrollTo(0, 0);
    });
  }


  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }
  
  function unlockScrollIfFree() {
    const open = ["menu-open", "search-open", "modal-open", "safety-open", "ig-open", "share-open", "viewer-open"];
    if (!open.some((c) => body.classList.contains(c))) body.classList.remove("no-scroll");
  }


  function bigSrc(src) {
    const m = src.match(/w_(\d+),h_(\d+)/);
    if (!m) return src;
    const k = Math.min(3840 / m[1], 2560 / m[2]);
    return src.replace(m[0], "w_" + Math.round(m[1] * k) + ",h_" + Math.round(m[2] * k));
  }


  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMenu();
      closeSearch();
      closeLogin();
      closeSafety();
      closeIg();
      closePostMenu();
      closeShare();
      closeViewer();
    }
  });
})();


(function () {
  var photo = document.querySelector(".hero-photo");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!photo || calm) return;

  var hero = photo.parentElement;
  var waiting = false;

  function move() {
    waiting = false;
    if (window.innerWidth <= 750) {
      photo.style.transform = "";
      return;
    }
    photo.style.transform = "translateY(" + (-0.8 * hero.getBoundingClientRect().top) + "px)";
  }

  function request() {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(move);
    }
  }

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  move();
})();