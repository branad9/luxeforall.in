/* ==========================================================================
   LuxeForAll — site behaviour
   Small, dependency-free, progressive enhancement. Everything here is
   optional: the site reads fine with JavaScript disabled.
   ========================================================================== */

(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var storage = {
    get: function (key) {
      try { return window.localStorage.getItem(key); } catch (e) { return null; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(key, value); } catch (e) { /* private mode */ }
    }
  };

  function $(selector, scope) {
    return (scope || doc).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(selector));
  }

  function on(el, type, handler, options) {
    if (el) el.addEventListener(type, handler, options || false);
  }

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */

  (function theme() {
    var toggles = $$("[data-theme-toggle]");

    function apply(mode, persist) {
      if (mode === "dark") {
        root.setAttribute("data-theme", "dark");
      } else {
        root.setAttribute("data-theme", "light");
      }
      toggles.forEach(function (button) {
        var dark = mode === "dark";
        button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
        button.setAttribute("aria-pressed", dark ? "true" : "false");
      });
      if (persist) storage.set("lfa-theme", mode);
    }

    var initial = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    apply(initial, false);

    toggles.forEach(function (button) {
      on(button, "click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next, true);
      });
    });

    // Follow the system only while the visitor has not chosen explicitly.
    if (window.matchMedia && !storage.get("lfa-theme")) {
      var media = window.matchMedia("(prefers-color-scheme: dark)");
      var listener = function (event) {
        if (!storage.get("lfa-theme")) apply(event.matches ? "dark" : "light", false);
      };
      if (media.addEventListener) media.addEventListener("change", listener);
      else if (media.addListener) media.addListener(listener);
    }
  })();

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */

  (function mobileNav() {
    var toggle = $("[data-nav-toggle]");
    var panel = $("[data-nav]");
    if (!toggle || !panel) return;

    function close() {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }

    function open() {
      panel.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
    }

    on(toggle, "click", function () {
      if (panel.hidden) open();
      else close();
    });

    $$("a", panel).forEach(function (link) { on(link, "click", close); });

    on(doc, "keydown", function (event) {
      if (event.key === "Escape" && !panel.hidden) {
        close();
        toggle.focus();
      }
    });

    if (window.matchMedia) {
      var wide = window.matchMedia("(min-width: 981px)");
      var reset = function (event) { if (event.matches) close(); };
      if (wide.addEventListener) wide.addEventListener("change", reset);
      else if (wide.addListener) wide.addListener(reset);
    }
  })();

  /* ------------------------------------------------------------------------
     Consent and consent-gated analytics
     ------------------------------------------------------------------------ */

  var analytics = (function () {
    var gtm = $('meta[name="lfa-gtm"]');
    var pixel = $('meta[name="lfa-pixel"]');
    return {
      gtmId: gtm ? gtm.getAttribute("content") : "",
      pixelId: pixel ? pixel.getAttribute("content") : "",
      loaded: false
    };
  })();

  function hasAnalytics() {
    return Boolean(analytics.gtmId || analytics.pixelId);
  }

  function loadAnalytics() {
    if (analytics.loaded || !hasAnalytics()) return;
    analytics.loaded = true;

    window.dataLayer = window.dataLayer || [];

    if (analytics.gtmId) {
      window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      var gtmScript = doc.createElement("script");
      gtmScript.async = true;
      gtmScript.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(analytics.gtmId);
      doc.head.appendChild(gtmScript);

      var gtmFrame = doc.createElement("iframe");
      gtmFrame.src = "https://www.googletagmanager.com/ns.html?id=" + encodeURIComponent(analytics.gtmId);
      gtmFrame.height = "0";
      gtmFrame.width = "0";
      gtmFrame.style.display = "none";
      gtmFrame.style.visibility = "hidden";
      gtmFrame.title = "Tag manager";
      doc.body.appendChild(gtmFrame);
    }

    if (analytics.pixelId) {
      /* Meta Pixel base code. */
      !function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = true;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      }(window, doc, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", analytics.pixelId);
      window.fbq("track", "PageView");
    }
  }

  (function consent() {
    var panel = $("[data-consent]");
    var choices = $$("[data-consent-choice]");
    var openers = $$("[data-consent-open]");
    var saved = storage.get("lfa-consent");
    var gpc = Boolean(window.navigator && window.navigator.globalPrivacyControl);

    function hide() {
      if (panel) panel.hidden = true;
    }

    function show() {
      if (!panel) return;
      panel.hidden = false;
      var first = $("[data-consent-choice]", panel) || $("a", panel);
      if (first) first.focus();
    }

    function choose(value) {
      var previous = storage.get("lfa-consent");
      storage.set("lfa-consent", value);
      hide();
      if (value === "granted") {
        loadAnalytics();
      } else if (value === "denied" && previous === "granted") {
        // Scripts already loaded cannot be unloaded safely; reload so no
        // further collection happens in this session.
        window.location.reload();
      }
    }

    // Global Privacy Control is treated as a decline; nothing loads.
    if (gpc) {
      if (saved !== "granted") {
        storage.set("lfa-consent", "denied");
        hide();
        return;
      }
    }

    if (saved === "granted") {
      loadAnalytics();
      hide();
    } else if (saved === "denied") {
      hide();
    } else if (hasAnalytics()) {
      show();
    } else {
      hide();
    }

    choices.forEach(function (button) {
      on(button, "click", function () {
        choose(button.getAttribute("data-consent-choice"));
      });
    });

    openers.forEach(function (button) {
      on(button, "click", function (event) {
        event.preventDefault();
        show();
      });
    });

    on(doc, "keydown", function (event) {
      if (event.key === "Escape" && panel && !panel.hidden) hide();
    });
  })();

  /* ------------------------------------------------------------------------
     Copy-to-clipboard
     ------------------------------------------------------------------------ */

  (function copy() {
    $$("[data-copy]").forEach(function (button) {
      on(button, "click", function () {
        var value = button.getAttribute("data-copy");
        var status = $("[data-copy-status]", button.closest(".share") || doc);

        function report(message) {
          if (!status) return;
          status.textContent = message;
          window.setTimeout(function () { status.textContent = ""; }, 2500);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(function () {
            report("Link copied");
          }).catch(function () {
            report("Copy failed — select the address bar");
          });
        } else {
          var input = doc.createElement("textarea");
          input.value = value;
          input.setAttribute("readonly", "");
          input.style.position = "absolute";
          input.style.left = "-9999px";
          doc.body.appendChild(input);
          input.select();
          try {
            doc.execCommand("copy");
            report("Link copied");
          } catch (e) {
            report("Copy failed — select the address bar");
          }
          doc.body.removeChild(input);
        }
      });
    });
  })();

  /* ------------------------------------------------------------------------
     Contact form — posts to Google Forms through a hidden iframe
     ------------------------------------------------------------------------ */

  (function contact() {
    var form = $("[data-contact-form]");
    var frame = $("#contact-hidden-iframe");
    var status = $("[data-contact-status]");
    if (!form || !frame || !status) return;

    var submit = $("[data-contact-submit]");
    var sent = false;
    var submittedAt = 0;

    // The Google Form asks for a source/referral link. Send the external
    // referrer when there is one; otherwise send this page.
    var sourceField = $("[data-contact-source]");
    if (sourceField && document.referrer) {
      try {
        var referrer = new URL(document.referrer);
        if (referrer.origin !== window.location.origin && /^https?:$/.test(referrer.protocol)) sourceField.value = referrer.href;
      } catch (error) {
        // Malformed referrer: keep the page URL.
      }
    }

    function setStatus(message, isError) {
      status.hidden = false;
      status.textContent = message;
      status.classList.toggle("is-error", Boolean(isError));
    }

    on(frame, "load", function () {
      if (!sent || !submittedAt || Date.now() - submittedAt < 400) return;
      sent = false;
      var pageField = form.querySelector('input[name^="entry."][type="hidden"]');
      var pageValue = pageField ? pageField.value : "";
      form.reset();
      if (pageField) pageField.value = pageValue;
      setStatus("Thank you — your message has been sent. We usually reply within 2–3 working days.", false);
      if (submit) {
        submit.disabled = false;
        submit.removeAttribute("aria-disabled");
      }
    });

    on(form, "submit", function (event) {
      var honey = form.querySelector('input[name="website"]');
      if (honey && honey.value) {
        event.preventDefault();
        setStatus("Your message could not be sent. Please try again.", true);
        return;
      }

      if (!form.checkValidity()) {
        event.preventDefault();
        setStatus("Please check the fields above and try again.", true);
        return;
      }

      sent = true;
      submittedAt = Date.now();
      setStatus("Sending your message…", false);
      if (submit) {
        submit.disabled = true;
        submit.setAttribute("aria-disabled", "true");
      }

      // If the iframe cannot load (blocked network, extension), say so rather
      // than leaving the visitor staring at a frozen form.
      window.setTimeout(function () {
        if (sent) {
          sent = false;
          if (submit) {
            submit.disabled = false;
            submit.removeAttribute("aria-disabled");
          }
          setStatus("The form could not confirm delivery. Please open the Google Form in a new tab instead.", true);
        }
      }, 12000);
    });
  })();

  /* ------------------------------------------------------------------------
     Search — downloads index.json once and filters locally
     ------------------------------------------------------------------------ */

  (function search() {
    var form = $("[data-search-form]");
    var input = $("[data-search-input]");
    var results = $("[data-search-results]");
    var status = $("[data-search-status]");
    if (!form || !input || !results || !status) return;

    var meta = $('meta[name="search-index"]');
    var indexURL = meta ? meta.getAttribute("content") : "/index.json";
    var entries = null;
    var loading = null;

    function escapeHTML(value) {
      return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function load() {
      if (entries) return Promise.resolve(entries);
      if (loading) return loading;
      loading = fetch(indexURL, { credentials: "same-origin" })
        .then(function (response) {
          if (!response.ok) throw new Error("Search index unavailable");
          return response.json();
        })
        .then(function (data) {
          entries = Array.isArray(data) ? data : [];
          return entries;
        })
        .catch(function (error) {
          loading = null;
          throw error;
        });
      return loading;
    }

    function score(entry, terms) {
      var title = (entry.title || "").toLowerCase();
      var description = (entry.description || "").toLowerCase();
      var content = (entry.content || "").toLowerCase();
      var categories = (entry.categories || []).join(" ").toLowerCase();
      var tags = (entry.tags || []).join(" ").toLowerCase();
      var total = 0;

      for (var i = 0; i < terms.length; i += 1) {
        var term = terms[i];
        var found = false;
        if (title.indexOf(term) !== -1) { total += 12; found = true; }
        if (categories.indexOf(term) !== -1) { total += 7; found = true; }
        if (tags.indexOf(term) !== -1) { total += 5; found = true; }
        if (description.indexOf(term) !== -1) { total += 4; found = true; }
        if (content.indexOf(term) !== -1) { total += 2; found = true; }
        if (!found) return 0;
      }
      return total;
    }

    function snippet(entry, terms) {
      var content = entry.content || "";
      var lower = content.toLowerCase();
      var position = -1;
      for (var i = 0; i < terms.length; i += 1) {
        position = lower.indexOf(terms[i]);
        if (position !== -1) break;
      }
      if (position === -1) return entry.description || "";
      var start = Math.max(0, position - 70);
      var end = Math.min(content.length, position + 150);
      return (start > 0 ? "…" : "") + content.slice(start, end).trim() + (end < content.length ? "…" : "");
    }

    function render(query) {
      var terms = query.toLowerCase().split(/\s+/).filter(function (term) { return term.length > 0; });
      results.innerHTML = "";

      if (!terms.length) {
        status.textContent = "Type a word to search the journal.";
        return;
      }

      load().then(function (data) {
        var matches = data
          .map(function (entry) { return { entry: entry, score: score(entry, terms) }; })
          .filter(function (item) { return item.score > 0; })
          .sort(function (a, b) { return b.score - a.score; })
          .slice(0, 20);

        if (!matches.length) {
          status.textContent = "No guides found for “" + query + "”. Try a broader term.";
          return;
        }

        status.textContent = matches.length + (matches.length === 1 ? " guide" : " guides") + " found for “" + query + "”.";

        matches.forEach(function (item) {
          var entry = item.entry;
          var article = doc.createElement("article");
          article.className = "search-result";

          var meta = [];
          if (entry.categories && entry.categories.length) meta.push(entry.categories[0]);
          if (entry.date) meta.push(entry.date);

          article.innerHTML =
            '<p class="search-result__meta">' + meta.map(escapeHTML).join(" · ") + "</p>" +
            '<h2 class="search-result__title"><a href="' + escapeHTML(entry.url) + '">' + escapeHTML(entry.title) + "</a></h2>" +
            '<p class="search-result__desc">' + escapeHTML(entry.description) + "</p>" +
            '<p class="search-result__match">' + escapeHTML(snippet(entry, terms)) + "</p>";

          results.appendChild(article);
        });
      }).catch(function () {
        status.textContent = "Search is unavailable right now. Please browse the journal instead.";
      });
    }

    var params = new URLSearchParams(window.location.search);
    var initial = params.get("q") || "";
    if (initial) {
      input.value = initial;
      render(initial);
    } else {
      status.textContent = "Type a word to search the journal.";
    }

    on(form, "submit", function (event) {
      event.preventDefault();
      var query = input.value.trim();
      var url = new URL(window.location.href);
      if (query) url.searchParams.set("q", query);
      else url.searchParams.delete("q");
      window.history.replaceState({}, "", url.toString());
      render(query);
    });

    var debounce;
    on(input, "input", function () {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(function () {
        if (input.value.trim().length > 1) render(input.value.trim());
      }, 220);
    });
  })();

  /* ------------------------------------------------------------------------
     Guided tour
     ------------------------------------------------------------------------ */

  (function tour() {
    var rootEl = $("[data-tour-root]");
    if (!rootEl) return;

    var card = $(".tour__card", rootEl);
    var spotlight = $("[data-tour-spotlight]", rootEl);
    var titleEl = $("[data-tour-title]", rootEl);
    var bodyEl = $("[data-tour-body]", rootEl);
    var progressEl = $("[data-tour-progress]", rootEl);
    var prevBtn = $("[data-tour-prev]", rootEl);
    var nextBtn = $("[data-tour-next]", rootEl);
    var closers = $$("[data-tour-close]", rootEl);
    var starters = $$("[data-tour-start]");

    var steps = [
      {
        selector: "[data-tour='header']",
        title: "Welcome to LuxeForAll",
        body: "A one-minute tour of how the site works. Use Next, the arrow keys, or Esc to leave at any time."
      },
      {
        selector: "[data-tour='nav']",
        title: "The main sections",
        body: "The journal holds every guide. Start here explains how we work, FAQ answers the common questions, and About covers who writes the site."
      },
      {
        selector: "[data-tour='search']",
        title: "Search without tracking",
        body: "Search downloads a small index into your browser and filters it locally. Your queries are never sent to a server."
      },
      {
        selector: "[data-tour='hero']",
        title: "What this site is for",
        body: "Practical, independent guides to authentic luxury — watches, bags, jewellery and style. No replicas, no paid rankings, no hype."
      },
      {
        selector: "[data-tour='categories']",
        title: "Browse by decision",
        body: "Categories are organised around real buying questions, so you can start with the decision rather than a brand."
      },
      {
        selector: "[data-tour='affiliate']",
        title: "Clear affiliate disclosure",
        body: "Links marked “Affiliate” may earn us a commission at no extra cost to you. The label never changes the advice or the ranking."
      },
      {
        selector: "[data-tour='contact-cta'], [data-tour='contact']",
        title: "Ask a question",
        body: "Use the contact form to send a question through Google Forms. We reply within 2–3 working days and never ask for payment details."
      }
    ];

    var active = [];
    var index = 0;
    var lastFocus = null;

    function visible(el) {
      if (!el) return false;
      var rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    }

    function collect() {
      active = steps.map(function (step) {
        var matches = step.selector.split(",");
        for (var i = 0; i < matches.length; i += 1) {
          var el = $(matches[i].trim());
          if (visible(el)) return { step: step, el: el };
        }
        return null;
      }).filter(Boolean);
    }

    function place(target) {
      if (!target || !spotlight || !card) return;
      var rect = target.getBoundingClientRect();
      var pad = 8;
      var top = Math.max(8, rect.top - pad);
      var left = Math.max(8, rect.left - pad);
      var width = Math.min(window.innerWidth - left - 8, rect.width + pad * 2);
      var height = Math.min(window.innerHeight - top - 8, rect.height + pad * 2);

      spotlight.style.top = top + "px";
      spotlight.style.left = left + "px";
      spotlight.style.width = width + "px";
      spotlight.style.height = height + "px";

      var cardWidth = Math.min(430, window.innerWidth - 32);
      var cardHeight = card.offsetHeight || 260;
      var below = rect.bottom + 18;
      var above = rect.top - cardHeight - 18;
      var cardTop = below;
      if (below + cardHeight > window.innerHeight - 16 && above > 16) cardTop = above;
      cardTop = Math.max(16, Math.min(cardTop, window.innerHeight - cardHeight - 16));

      var cardLeft = Math.min(
        Math.max(16, rect.left + rect.width / 2 - cardWidth / 2),
        window.innerWidth - cardWidth - 16
      );
      card.style.width = cardWidth + "px";
      card.style.top = cardTop + "px";
      card.style.left = cardLeft + "px";
      card.style.right = "auto";
      card.style.bottom = "auto";
    }

    function render() {
      var current = active[index];
      if (!current) return;

      titleEl.textContent = current.step.title;
      bodyEl.textContent = current.step.body;
      progressEl.textContent = (index + 1) + " / " + active.length;

      prevBtn.hidden = index === 0;
      nextBtn.textContent = index === active.length - 1 ? "Finish" : "Next";

      var target = current.el;
      try {
        var rect = target.getBoundingClientRect();
        if (rect.top < 80 || rect.bottom > window.innerHeight - 80) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } catch (e) { /* older browsers */ }

      window.setTimeout(function () { place(target); }, 260);
      place(target);
    }

    function open(startAt) {
      collect();
      if (!active.length) return;
      lastFocus = doc.activeElement;
      index = Math.max(0, Math.min(startAt || 0, active.length - 1));
      rootEl.hidden = false;
      doc.body.style.overflow = "hidden";
      render();
      card.focus();
      on(doc, "keydown", keydown);
      window.addEventListener("resize", reposition);
      window.addEventListener("scroll", reposition, { passive: true });
    }

    function close() {
      rootEl.hidden = true;
      doc.body.style.overflow = "";
      doc.removeEventListener("keydown", keydown);
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function reposition() {
      var current = active[index];
      if (current) place(current.el);
    }

    function go(delta) {
      var next = index + delta;
      if (next < 0) next = 0;
      if (next >= active.length) {
        close();
        return;
      }
      index = next;
      render();
    }

    function keydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
      } else if (event.key === "Tab") {
        var focusables = $$("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])", card)
          .filter(function (el) { return !el.hidden; });
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && doc.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && doc.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    starters.forEach(function (button) {
      on(button, "click", function (event) {
        event.preventDefault();
        open(0);
      });
    });

    closers.forEach(function (el) { on(el, "click", close); });
    on(nextBtn, "click", function () { go(1); });
    on(prevBtn, "click", function () { go(-1); });

    if (new URLSearchParams(window.location.search).get("tour") === "1") {
      window.setTimeout(function () { open(0); }, 500);
    }
  })();

  /* ------------------------------------------------------------------------
     Small niceties
     ------------------------------------------------------------------------ */

  (function anchors() {
    // Keep in-page targets clear of the sticky header.
    on(doc, "click", function (event) {
      var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = doc.getElementById(id.slice(1));
      if (!target) return;
      event.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 96;
      window.scrollTo({ top: top, behavior: "smooth" });
      if (history.replaceState) history.replaceState({}, "", id);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  })();
})();
