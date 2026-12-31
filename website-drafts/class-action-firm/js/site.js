/* Menu, team pages, question search and the contact form. */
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

  /* Menu */
  var menuButton = document.querySelector(".menu-button");
  var nav = document.querySelector(".site-nav");
  document.body.classList.remove("menu-open");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "Close" : "Menu";
  }
  menuButton.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  document.querySelector(".site-header").addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuButton.focus(); }
  });

  /* Team lists. data-people="wages" shows only people who handle that area. */
  document.querySelectorAll("[data-people]").forEach(function (list) {
    var only = list.dataset.people;
    people.forEach(function (person) {
      if (only && (person.role === "Founder" || person.areas.indexOf(only) === -1)) return;
      var card = el("a", "person");
      card.href = "attorney.html?name=" + encodeURIComponent(person.slug);
      var frame = el("span", "ph");
      frame.appendChild(photo(person));
      var text = el("span", "person-text");
      text.append(el("strong", "", person.name), el("span", "role", person.role), el("span", "focus", person.focus));
      if (person.sample) text.appendChild(el("span", "sample", "Sample profile"));
      card.append(frame, text);
      list.appendChild(card);
    });
  });

  /* Profile page */
  var profile = document.querySelector("[data-profile]");
  if (profile && people.length) {
    var person = people.find(function (p) { return p.slug === params.get("name"); }) || people[0];
    var founder = person.role === "Founder";
    document.title = person.name + " | Cohen Employment Law";
    var top = el("div", "wrap pro-top");
    var frame = el("div", "ph");
    frame.appendChild(photo(person));
    var intro = el("div", "pro-text");
    intro.append(el("h1", "", person.name), el("p", "role", person.role), el("p", "focus", person.focus));
    if (person.sample) intro.appendChild(el("p", "sample", "Sample profile"));
    var ask = el("a", "btn", founder ? "Contact the firm" : "Contact " + person.name.split(" ")[0]);
    ask.href = "contact.html" + (founder ? "" : "?attorney=" + encodeURIComponent(person.slug));
    intro.appendChild(ask);
    top.append(frame, intro);
    var body = el("div", "wrap pro-body");
    var story = el("div", "prose");
    person.bio.forEach(function (paragraph) { story.appendChild(el("p", "", paragraph)); });
    var facts = el("div", "facts");
    [["Practice", person.areas.map(function (key) { return areaNames[key] || key; })],
      ["Recognition", person.recognition], ["Admissions", person.admissions], ["Education", person.education]
    ].forEach(function (group) {
      if (!group[1] || !group[1].length) return;
      var block = el("div");
      var list = el("ul");
      group[1].forEach(function (item) { list.appendChild(el("li", "", item)); });
      block.append(el("h2", "", group[0]), list);
      facts.appendChild(block);
    });
    body.append(story, facts);
    profile.append(top, body);
  }

  /* Question search */
  var search = document.querySelector("[data-question-search]");
  if (search) {
    var status = document.querySelector("[data-question-status]");
    search.addEventListener("input", function () {
      var words = search.value.toLowerCase().split(/\s+/).filter(function (word) { return word.length > 2; });
      var shown = 0;
      document.querySelectorAll(".faq details").forEach(function (item) {
        var text = item.textContent.toLowerCase();
        item.hidden = !words.every(function (word) { return text.indexOf(word) !== -1; });
        if (!item.hidden) shown += 1;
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
      if (person.role === "Founder" || !form.elements.attorney) return;
      var option = el("option", "", person.name);
      option.value = person.slug;
      form.elements.attorney.appendChild(option);
    });
    ["attorney", "topic", "case"].forEach(function (field) {
      var select = form.elements[field];
      if (!select || !params.get(field)) return;
      select.value = params.get(field);
      if (select.selectedIndex < 0) select.selectedIndex = 0;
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

/* Case finder on the home page and filters on the cases page */
(function () {
  "use strict";
  var params = new URLSearchParams(location.search);
  var pick = document.querySelector("[data-case-pick]");
  if (pick) {
    pick.addEventListener("change", function () {
      document.querySelector("[data-case-go]").setAttribute("href", "cases.html" + (pick.value ? "?work=" + encodeURIComponent(pick.value) : ""));
    });
  }
  var list = document.querySelector("[data-cases]");
  if (!list) return;
  var filters = document.querySelectorAll("[data-filter]");
  var cards = list.querySelectorAll(".case");
  function run() {
    var shown = 0;
    cards.forEach(function (card) {
      card.hidden = !Array.prototype.every.call(filters, function (f) { return !f.value || card.dataset[f.dataset.filter] === f.value; });
      if (!card.hidden) shown += 1;
    });
    document.querySelector("[data-count]").textContent = shown + (shown === 1 ? " case" : " cases");
    document.querySelector("[data-none]").hidden = shown > 0;
  }
  if (params.get("work")) filters[0].value = params.get("work");
  filters.forEach(function (f) { f.addEventListener("change", run); });
  run();
})();
