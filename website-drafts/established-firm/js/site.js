/* Menu, people, question search and the contact form. */
(function () {
  "use strict";
  var people = window.ATTORNEYS || [];
  var areaNames = window.AREA_NAMES || {};
  var params = new URLSearchParams(location.search);

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function photo(person) {
    var img = el("img");
    img.src = person.photo;
    img.alt = "Portrait of " + person.name;
    return img;
  }
  function profileLink(person, className) {
    var link = el("a", className);
    link.href = "attorney.html?name=" + encodeURIComponent(person.slug);
    return link;
  }

  /* Menus */
  var menuButton = document.querySelector(".menu-button");
  var nav = document.querySelector(".site-nav");
  var sub = document.querySelector(".has-sub");
  var subToggle = document.querySelector(".sub-toggle");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "Close" : "Menu";
  }
  function setSub(open) {
    sub.classList.toggle("open", open);
    subToggle.setAttribute("aria-expanded", String(open));
  }
  menuButton.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  subToggle.addEventListener("click", function () { setSub(!sub.classList.contains("open")); });
  sub.addEventListener("focusout", function (event) {
    if (event.relatedTarget && !sub.contains(event.relatedTarget)) setSub(false);
  });
  nav.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (sub.classList.contains("open")) { setSub(false); subToggle.focus(); }
    else if (nav.classList.contains("open")) { setMenu(false); menuButton.focus(); }
  });

  /* Team grid */
  document.querySelectorAll("[data-people]").forEach(function (list) {
    people.forEach(function (person) {
      var card = profileLink(person, "person");
      var frame = el("span", "ph");
      frame.appendChild(photo(person));
      card.append(frame, el("h3", "", person.name), el("p", "role", person.role), el("p", "focus", person.focus));
      if (person.sample) card.appendChild(el("span", "sample", "Sample profile"));
      list.appendChild(card);
    });
  });

  /* Short list on each practice page */
  document.querySelectorAll("[data-people-mini]").forEach(function (list) {
    people.filter(function (person) {
      return person.role !== "Founder" && person.areas.indexOf(list.dataset.peopleMini) !== -1;
    }).forEach(function (person) {
      var link = profileLink(person, "");
      var text = el("span");
      text.append(el("b", "", person.name), el("small", "", person.role + (person.sample ? " (sample profile)" : "")));
      link.append(photo(person), text);
      list.appendChild(link);
    });
  });

  /* Filter on the team page */
  var filters = document.querySelector("[data-people-filter]");
  if (filters) {
    var cards = document.querySelectorAll("[data-people] .person");
    var addFilter = function (key, label) {
      var button = el("button", "", label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(key === ""));
      button.addEventListener("click", function () {
        filters.querySelectorAll("button").forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === button));
        });
        cards.forEach(function (card, index) {
          card.hidden = key !== "" && people[index].areas.indexOf(key) === -1;
        });
      });
      filters.appendChild(button);
    };
    addFilter("", "Everyone");
    Object.keys(areaNames).forEach(function (key) { addFilter(key, areaNames[key]); });
  }

  /* Profile page */
  var profile = document.querySelector("[data-profile]");
  if (profile && people.length) {
    var person = people.find(function (p) { return p.slug === params.get("name"); }) || people[0];
    document.title = person.name + " | Cohen Employment Law";
    var top = el("div", "pro-top");
    var topWrap = el("div", "wrap");
    var frame = el("div", "ph");
    frame.appendChild(photo(person));
    var intro = el("div", "pro-text");
    intro.append(el("h1", "", person.name), el("p", "role", person.role));
    if (person.sample) intro.appendChild(el("span", "sample", "Sample profile"));
    intro.appendChild(el("p", "focus", person.focus));
    var ask = el("a", "btn", person.role === "Founder" ? "Contact the firm" : "Contact " + person.name.split(" ")[0]);
    ask.href = "contact.html" + (person.role === "Founder" ? "" : "?attorney=" + encodeURIComponent(person.slug));
    intro.appendChild(ask);
    topWrap.append(frame, intro);
    top.appendChild(topWrap);

    var section = el("section", "sec");
    var columns = el("div", "wrap main-side");
    var story = el("div", "prose");
    story.appendChild(el("h2", "", "Biography"));
    person.bio.forEach(function (paragraph) { story.appendChild(el("p", "", paragraph)); });
    var facts = el("aside", "side facts");
    [["Practice areas", person.areas.map(function (key) { return areaNames[key] || key; })],
      ["Recognition", person.recognition], ["Admissions", person.admissions], ["Education", person.education]
    ].forEach(function (group) {
      if (!group[1] || !group[1].length) return;
      var list = el("ul");
      group[1].forEach(function (item) { list.appendChild(el("li", "", item)); });
      facts.append(el("h2", "", group[0]), list);
    });
    columns.append(story, facts);
    section.appendChild(columns);
    profile.append(top, section);
  }

  /* Question search */
  var search = document.querySelector("[data-question-search]");
  if (search) {
    var status = document.querySelector("[data-question-status]");
    var items = document.querySelectorAll(".faq details");
    search.addEventListener("input", function () {
      var words = search.value.toLowerCase().split(/\s+/).filter(function (word) { return word.length > 2; });
      var shown = 0;
      items.forEach(function (item) {
        var text = item.textContent.toLowerCase();
        var match = words.every(function (word) { return text.indexOf(word) !== -1; });
        item.hidden = !match;
        if (match) shown += 1;
      });
      document.querySelectorAll(".faq-group").forEach(function (group) {
        group.hidden = !group.querySelector("details:not([hidden])");
      });
      status.textContent = !words.length ? "" : shown ? shown + (shown === 1 ? " answer" : " answers") : "No match. Try fewer words, or contact us.";
    });
  }

  /* Contact form. Draft only: connect it to a form service before launch. */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    people.forEach(function (person) {
      if (person.role === "Founder") return;
      var option = el("option", "", person.name);
      option.value = person.slug;
      form.elements.attorney.appendChild(option);
    });
    ["attorney", "topic"].forEach(function (field) {
      if (!params.get(field)) return;
      form.elements[field].value = params.get(field);
      if (form.elements[field].selectedIndex < 0) form.elements[field].selectedIndex = 0;
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var done = document.querySelector("[data-form-done]");
      form.hidden = true;
      done.hidden = false;
      done.focus();
    });
  }
})();
