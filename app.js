// ============================================================
// app.js — what your site DOES.
// Plain JavaScript, no libraries, no installs.
// It uses STARTUP and LISTINGS from data.js (loaded first).
// ============================================================

(function () {
  "use strict";

  // ----------------------------------------------------------
  // 1. Saving things in the browser (localStorage).
  //    This only remembers things on THIS browser on THIS device.
  //    Your teammates and your customers will NOT see it.
  //    A real product would need a server and a database for that.
  // ----------------------------------------------------------
  const storage = {
    get: function (key, fallback) {
      try {
        const saved = localStorage.getItem(key);
        return saved === null ? fallback : JSON.parse(saved);
      } catch (error) {
        return fallback; // storage blocked or broken: just carry on
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        // storage blocked (e.g. private window): ignore
      }
    }
  };

  let savedIds = storage.get("savedIds", []);

  // ----------------------------------------------------------
  // 2. Put the startup's name and pitch on the page.
  // ----------------------------------------------------------
  document.title = STARTUP.name;
  document.getElementById("brand-name").textContent = STARTUP.name;
  document.getElementById("tagline").textContent = STARTUP.tagline;
  document.getElementById("pitch").textContent = STARTUP.pitch;

  // ----------------------------------------------------------
  // 3. Views: show one section at a time, based on the #link in the address bar.
  // ----------------------------------------------------------
  function showView() {
    const requested = (window.location.hash || "#home").slice(1);
    const views = document.querySelectorAll("[data-view]");
    const exists = Array.prototype.some.call(views, function (view) {
      return view.id === requested;
    });
    const current = exists ? requested : "home";

    views.forEach(function (view) {
      view.hidden = view.id !== current;
    });

    document.querySelectorAll("nav a").forEach(function (link) {
      if (link.getAttribute("href") === "#" + current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", showView);

  // ----------------------------------------------------------
  // 4. Explore page: build one card per listing.
  //    We use textContent (not innerHTML) so text is always shown
  //    as text — a basic security habit.
  // ----------------------------------------------------------
  const grid = document.getElementById("listing-grid");
  const searchBox = document.getElementById("search-box");
  const categoryFilter = document.getElementById("category-filter");
  const sportFilter = document.getElementById("sport-filter");
  const locationFilter = document.getElementById("location-filter");
  const budgetFilter = document.getElementById("budget-filter");
  const emptyMessage = document.getElementById("empty-message");
  const savedCount = document.getElementById("saved-count");
  const exploreHeading = document.getElementById("explore-heading");
  const exploreIntro = document.getElementById("explore-intro");

  function setPathway(pathway) {
    if (pathway === "business") {
      categoryFilter.value = "Sports Team";
      exploreHeading.textContent = "Sports teams for businesses";
      exploreIntro.textContent = "Browse youth teams seeking local business support.";
    } else if (pathway === "team") {
      categoryFilter.value = "Team";
      exploreHeading.textContent = "Find sponsors";
      exploreIntro.textContent = "Explore fictional businesses, their made-up sponsorship offers, imaginary locations, and sports of interest.";
    }
    renderListings();
  }

  document.querySelectorAll(".pathway-link").forEach(function (link) {
    link.addEventListener("click", function () {
      setPathway(link.dataset.pathway);
    });
  });

  function makeCard(item) {
    const card = document.createElement("article");
    card.className = "card";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item.category;

    const title = document.createElement("h2");
    title.textContent = item.name;

    const text = document.createElement("p");
    text.textContent = item.description;

    if (item.sponsorshipAmount !== undefined) {
      const details = document.createElement("ul");
      details.className = "opportunity-details";

      [
        ["Sponsorship offer", "$" + item.sponsorshipAmount.toLocaleString()],
        ["Business location", item.location],
        ["Sports", item.sports.join(", ")]
      ].forEach(function (detail) {
        const row = document.createElement("li");
        const label = document.createElement("strong");
        label.textContent = detail[0] + ": ";
        row.append(label, document.createTextNode(detail[1]));
        details.append(row);
      });
      card.append(tag, title, text, details);
    } else {
      card.append(tag, title, text);
    }

    const isSaved = savedIds.indexOf(item.id) !== -1;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button secondary";
    button.textContent = isSaved ? "Saved ✓" : "Save";
    button.setAttribute("aria-pressed", isSaved ? "true" : "false");
    button.addEventListener("click", function () {
      toggleSaved(item.id);
    });

    const requestButton = document.createElement("button");
    requestButton.type = "button";
    requestButton.className = "button request-button";
    requestButton.textContent = "Request sponsorship";
    requestButton.addEventListener("click", function () {
      requestButton.textContent = "Request sent ✓";
      requestButton.disabled = true;
      confirmation.hidden = false;
    });

    const confirmation = document.createElement("p");
    confirmation.className = "request-confirmation";
    confirmation.setAttribute("role", "status");
    confirmation.setAttribute("aria-live", "polite");
    confirmation.hidden = true;
    confirmation.textContent = "Sponsorship request sent for " + item.name + ".";

    const actions = document.createElement("div");
    actions.className = "card-actions";
    actions.append(button, requestButton);

    card.append(actions, confirmation);
    return card;
  }

  function toggleSaved(id) {
    if (savedIds.indexOf(id) === -1) {
      savedIds.push(id);
    } else {
      savedIds = savedIds.filter(function (savedId) { return savedId !== id; });
    }
    storage.set("savedIds", savedIds);
    renderListings();
  }

  function renderListings() {
    const query = searchBox.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const sport = sportFilter.value;
    const location = locationFilter.value;
    const minimumOffer = Number(budgetFilter.value);
    const usingSponsorFilters = sport !== "All" || location !== "All" || minimumOffer > 0;
    const matches = LISTINGS.filter(function (item) {
      const searchableText = [
        item.name,
        item.category,
        item.description,
        item.location || "",
        item.sports ? item.sports.join(" ") : "",
        item.sponsorshipAmount === undefined ? "" : String(item.sponsorshipAmount)
      ].join(" ").toLowerCase();
      const matchesQuery = searchableText.indexOf(query) !== -1;
      const matchesCategory = category === "All"
        || (category === "Team"
          ? item.sponsorshipAmount !== undefined
          : item.category === category);
      const matchesSponsorFilters = !usingSponsorFilters
        || (item.sponsorshipAmount !== undefined
          && (sport === "All" || item.sports.indexOf(sport) !== -1)
          && (location === "All" || item.location === location)
          && item.sponsorshipAmount >= minimumOffer);
      return matchesQuery && matchesCategory && matchesSponsorFilters;
    });

    grid.replaceChildren.apply(grid, matches.map(makeCard));
    emptyMessage.hidden = matches.length > 0;
    savedCount.textContent = savedIds.length === 0
      ? "Tap Save on anything you like."
      : "You've saved " + savedIds.length + " item(s) on this device.";
  }

  searchBox.addEventListener("input", renderListings);
  categoryFilter.addEventListener("change", renderListings);
  sportFilter.addEventListener("change", renderListings);
  locationFilter.addEventListener("change", renderListings);
  budgetFilter.addEventListener("change", renderListings);

  const businessSlider = document.getElementById("business-slider");
  const teamSlider = document.getElementById("team-slider");
  const businessCount = document.getElementById("business-count");
  const teamCount = document.getElementById("team-count");
  const connectionCount = document.getElementById("connection-count");
  const connectionExplanation = document.getElementById("connection-explanation");

  function updateNetworkSimulation() {
    const businesses = Number(businessSlider.value);
    const teams = Number(teamSlider.value);
    const connections = businesses * teams;

    businessCount.textContent = businesses.toLocaleString();
    teamCount.textContent = teams.toLocaleString();
    connectionCount.textContent = connections.toLocaleString();
    connectionExplanation.textContent = businesses.toLocaleString() + " businesses × "
      + teams.toLocaleString() + " teams = " + connections.toLocaleString()
      + " possible connections.";
  }

  businessSlider.addEventListener("input", updateNetworkSimulation);
  teamSlider.addEventListener("input", updateNetworkSimulation);

  // ----------------------------------------------------------
  // 5. Start up.
  // ----------------------------------------------------------
  updateNetworkSimulation();
  renderListings();
  showView();
})();
