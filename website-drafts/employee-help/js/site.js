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

/* The short question-and-answer check on the home page.
   Each topic has three situations. Each situation has: the option, the answer, what to gather. */
(function () {
  "use strict";
  var box = document.querySelector("[data-check]");
  if (!box) return;
  var topics = [
    { page: "help-with-pay.html", topic: "wages", ask: "Which is closest?", items: [
      ["I work long hours on a salary", "You may be owed overtime. A salary alone does not rule it out. Most exempt employees must earn at least $684 a week, and their real duties also have to fit an exemption.", ["A rough list of your weekly hours", "Your job description", "Recent pay stubs"]],
      ["I work time that is not on my pay stub", "Work your employer knows about generally has to be paid, including before a shift, after it or through a meal break. That can be true even if nobody approved the extra time.", ["Dates and times you worked", "Texts or emails sent outside your shift", "Recent pay stubs"]],
      ["I am missing tips, a bonus or a commission", "Managers cannot keep your tips. Whether a bonus or commission is owed depends on the written plan and when it was earned, and leaving the job does not always end your right to it.", ["The commission or bonus plan", "Sales or tip records", "Your last few pay stubs"]] ] },
    { page: "help-with-signing.html", topic: "agreements", ask: "What have you been given?", items: [
      ["A severance offer", "Do not rush. Signing usually means giving up legal claims. If you are 40 or older and the offer covers federal age claims, you must be given at least 21 days to think about it.", ["The full offer and any attachments", "The date you were told to respond by", "Your last review and termination letter"]],
      ["A non-compete", "It may not be enforceable. It has to be reasonable in time and place, and Virginia bars non-competes for many employees, including those entitled to overtime.", ["The agreement and the date you signed it", "Your job title and how you are paid", "Details of the job you want to take"]],
      ["A new job offer or contract", "Look past the salary. Check when bonuses and equity are earned, what happens if you are let go, and what you could not do after leaving.", ["The offer letter and contract", "Any plan documents it mentions", "Questions you already have"]] ] },
    { page: "help-with-job-loss.html", topic: "workplace", ask: "What happened first?", items: [
      ["I complained or reported something", "The law protects many kinds of complaint, including about pay, discrimination and safety. If you were punished for one, that can be a claim of its own.", ["What you reported, to whom and when", "What happened afterwards", "Any emails or messages about it"]],
      ["I think it was discrimination", "It is unlawful to fire someone because of traits such as race, sex, age, disability, religion or national origin. Deadlines can be as short as 180 days, so ask soon.", ["What was said, and who heard it", "How others in your position were treated", "Reviews and your termination letter"]],
      ["I was not given a reason", "Employers usually do not have to give one. That makes the timing and what came before it more important. We can help you see whether it adds up.", ["A short timeline of the last few months", "Your reviews", "Anything you were asked to sign"]] ] },
    { page: "help-with-leave.html", topic: "workplace", ask: "What do you need?", items: [
      ["Time off for a baby or family", "You may have up to 12 weeks of protected, unpaid leave under the FMLA. It generally applies after a year and 1,250 hours with an employer that has at least 50 employees nearby.", ["The date you started", "Roughly how many people work there", "Your request and any reply"]],
      ["A change because of my health or pregnancy", "Employers with at least 15 employees generally have to consider reasonable changes, such as a different schedule or lighter duties. Telling them you need one is enough to start.", ["What you asked for, and when", "A doctor’s note, if you have one", "Any reply from HR"]],
      ["I asked, and they said no", "An employer can refuse some requests, but it should discuss them with you first. If you were punished for asking, that may be a separate problem.", ["Your request", "The refusal, or notes of what was said", "Anything that has changed since"]] ] }
  ];
  var title = box.querySelector("[data-check-title]");
  var body = box.querySelector("[data-check-body]");
  var start = body.innerHTML;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function backButton(label, action) {
    var button = el("button", "back", label);
    button.type = "button";
    button.addEventListener("click", action);
    return button;
  }
  function show(heading, nodes) {
    title.textContent = heading;
    body.replaceChildren.apply(body, nodes);
    title.focus({ preventScroll: true });
  }
  function first() {
    title.textContent = "What is going on?";
    body.innerHTML = start;
    title.focus({ preventScroll: true });
  }
  function second(index) {
    var list = el("div", "opts three");
    topics[index].items.forEach(function (item, at) {
      var button = el("button", "opt");
      button.type = "button";
      button.appendChild(el("strong", "", item[0]));
      button.addEventListener("click", function () { answer(index, at); });
      list.appendChild(button);
    });
    show(topics[index].ask, [list, backButton("Back", first)]);
  }
  function answer(index, at) {
    var item = topics[index].items[at];
    var wrap = el("div", "answer");
    var text = el("div");
    text.append(el("p", "", item[1]), el("p", "note", "General information, not legal advice. The details of your situation can change the answer."));
    var gather = el("div");
    var list = el("ul");
    item[2].forEach(function (thing) { list.appendChild(el("li", "", thing)); });
    gather.append(el("h3", "", "Worth gathering"), list);
    var acts = el("div", "acts");
    var talk = el("a", "btn", "Talk to a lawyer about this");
    talk.href = "contact.html?topic=" + topics[index].topic;
    var read = el("a", "btn quiet", "Read more first");
    read.href = topics[index].page;
    acts.append(talk, read);
    wrap.append(text, gather, acts);
    show(item[0], [wrap, backButton("Back", function () { second(index); })]);
  }
  body.addEventListener("click", function (event) {
    var link = event.target.closest("[data-check-topic]");
    if (!link || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    event.stopPropagation();
    second(Number(link.dataset.checkTopic));
  });
})();
