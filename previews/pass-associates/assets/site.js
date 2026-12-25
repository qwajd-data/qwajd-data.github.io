(function () {
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  var backdrop = document.getElementById("drawerBackdrop");
  function setMenu(open) {
    if (!navLinks || !menuBtn || !backdrop) return;
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    backdrop.classList.toggle("on", open);
    backdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      var first = navLinks.querySelector("a");
      if (first) first.focus();
    }
  }
  if (menuBtn && navLinks && backdrop) {
    menuBtn.addEventListener("click", function () {
      setMenu(!navLinks.classList.contains("open"));
    });
    backdrop.addEventListener("click", function () { setMenu(false); });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (!navLinks.classList.contains("open")) return;
      if (e.key === "Escape") {
        setMenu(false);
        menuBtn.focus();
        return;
      }
      if (e.key !== "Tab") return;
      var items = [menuBtn].concat([].slice.call(navLinks.querySelectorAll("a[href]")));
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1180) setMenu(false);
    });
  }

  var finderTabs = [].slice.call(document.querySelectorAll(".finder-tab"));
  var finderPanels = [].slice.call(document.querySelectorAll(".finder-panel"));
  function activateFinder(id) {
    finderTabs.forEach(function (tab) {
      var on = tab.id === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
    finderPanels.forEach(function (panel) {
      var on = panel.getAttribute("aria-labelledby") === id;
      panel.classList.toggle("on", on);
      panel.hidden = !on;
    });
  }
  if (finderTabs.length) {
    activateFinder("mode-service");
    finderTabs.forEach(function (tab) {
      tab.addEventListener("click", function () { activateFinder(tab.id); });
      tab.addEventListener("keydown", function (e) {
        var i = finderTabs.indexOf(tab);
        var next = null;
        if (e.key === "ArrowRight") next = finderTabs[(i + 1) % finderTabs.length];
        if (e.key === "ArrowLeft") next = finderTabs[(i - 1 + finderTabs.length) % finderTabs.length];
        if (e.key === "Home") next = finderTabs[0];
        if (e.key === "End") next = finderTabs[finderTabs.length - 1];
        if (!next) return;
        e.preventDefault();
        next.focus();
        activateFinder(next.id);
      });
    });
  }

  var triviaApi = window.PASS_TRIVIA;
  var DISMISS_KEY = "pass-associates-trivia-dismissed";

  function topicClass(topic) {
    return topic === "texas" ? "topic-badge texas" : "topic-badge env";
  }

  function renderChoices(container, item, onAnswer) {
    container.replaceChildren();
    item.choices.forEach(function (choice, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = choice;
      btn.addEventListener("click", function () { onAnswer(idx); });
      container.appendChild(btn);
    });
  }

  function markAnswer(container, item, idx) {
    var buttons = [].slice.call(container.querySelectorAll("button"));
    buttons.forEach(function (btn, i) {
      btn.disabled = true;
      if (i === item.answer) {
        btn.classList.add("correct");
        btn.setAttribute("aria-label", btn.textContent + " (correct answer)");
      }
      if (i === idx && idx !== item.answer) {
        btn.classList.add("wrong");
        btn.setAttribute("aria-label", btn.textContent + " (your answer, incorrect)");
      }
    });
    return idx === item.answer;
  }

  function bindDailyPlayer(opts) {
    if (!triviaApi || !opts.questionEl) return null;
    var set = triviaApi.dailySet();
    var index = 0;
    var locked = false;

    function current() { return set[index]; }
    function otherIndex() {
      var topic = current().topic;
      for (var i = 1; i <= set.length; i += 1) {
        var next = (index + i) % set.length;
        if (set[next].topic !== topic) return next;
      }
      return (index + 1) % set.length;
    }
    function render() {
      locked = false;
      var item = current();
      if (opts.dateEl) opts.dateEl.textContent = triviaApi.formatLongDate();
      if (opts.topicEl) {
        opts.topicEl.className = topicClass(item.topic);
        opts.topicEl.textContent = triviaApi.topicLabel(item.topic);
      }
      if (opts.kickerEl) opts.kickerEl.textContent = item.kicker;
      if (opts.titleEl) opts.titleEl.textContent = "Today’s " + triviaApi.topicLabel(item.topic) + " question";
      opts.questionEl.textContent = item.q;
      renderChoices(opts.choicesEl, item, answer);
      opts.explainEl.className = "explain";
      opts.explainEl.textContent = "";
    }
    function answer(idx) {
      if (locked) return;
      locked = true;
      var item = current();
      var ok = markAnswer(opts.choicesEl, item, idx);
      opts.explainEl.className = "explain on " + (ok ? "ok" : "bad");
      opts.explainEl.textContent = (ok ? "Correct. " : "Not quite. ") + item.explain;
    }
    if (opts.anotherBtn) {
      opts.anotherBtn.addEventListener("click", function () {
        index = (index + 1) % set.length;
        render();
        opts.questionEl.focus();
      });
    }
    if (opts.switchBtn) {
      opts.switchBtn.addEventListener("click", function () {
        index = otherIndex();
        render();
        opts.questionEl.focus();
      });
    }
    if (opts.questionEl && !opts.questionEl.hasAttribute("tabindex")) {
      opts.questionEl.setAttribute("tabindex", "-1");
    }
    render();
    return { render: render };
  }

  var quiz = document.getElementById("quiz");
  if (quiz && triviaApi) {
    var qi = 0, score = 0, locked = false;
    var topicFilter = "all";
    var questions = triviaApi.dailyQuiz(topicFilter, 8);
    var quizPlay = document.getElementById("quizPlay");
    var quizResults = document.getElementById("quizResults");
    var quizQuestion = document.getElementById("quizQuestion");
    var quizKicker = document.getElementById("quizKicker");
    var quizChoices = document.getElementById("quizChoices");
    var quizExplain = document.getElementById("quizExplain");
    var quizNext = document.getElementById("quizNext");
    var quizBar = document.getElementById("quizBar");
    var quizProgressLabel = document.getElementById("quizProgressLabel");
    var quizScoreLabel = document.getElementById("quizScoreLabel");
    var filterButtons = [].slice.call(document.querySelectorAll(".trivia-filter"));

    function ratingFor(n, total) {
      if (n === total) return ["Perfect round", "You cleared today’s set. Come back tomorrow for a fresh mix of Environmental and Texas questions."];
      if (n >= Math.ceil(total * 0.75)) return ["Strong showing", "A few details still deserve a second look. Tomorrow’s questions will rotate automatically."];
      if (n >= Math.ceil(total * 0.5)) return ["Solid foundation", "You have a good start. Try the other topic filter or return tomorrow for a new daily set."];
      return ["Good start", "These topics are easier with a second pass. Use the filters to focus on Environmental or Texas questions."];
    }
    function startQuiz() {
      qi = 0;
      score = 0;
      questions = triviaApi.dailyQuiz(topicFilter, 8);
      renderQuestion();
    }
    function renderQuestion() {
      locked = false;
      var item = questions[qi];
      quizPlay.hidden = false;
      quizResults.classList.remove("on");
      quizResults.hidden = true;
      quizKicker.textContent = triviaApi.topicLabel(item.topic) + " · " + item.kicker;
      quizQuestion.textContent = item.q;
      renderChoices(quizChoices, item, answer);
      quizExplain.className = "explain";
      quizExplain.textContent = "";
      quizNext.hidden = true;
      quizNext.textContent = qi === questions.length - 1 ? "See results" : "Next question";
      quizProgressLabel.textContent = "Question " + (qi + 1) + " of " + questions.length;
      quizScoreLabel.textContent = "Score: " + score;
      quizBar.style.width = ((qi) / questions.length * 100) + "%";
      var progress = quizBar.parentElement;
      if (progress) {
        progress.setAttribute("aria-valuemax", String(questions.length));
        progress.setAttribute("aria-valuenow", String(qi));
      }
    }
    function answer(idx) {
      if (locked) return;
      locked = true;
      var item = questions[qi];
      var ok = markAnswer(quizChoices, item, idx);
      if (ok) score += 1;
      quizScoreLabel.textContent = "Score: " + score;
      quizExplain.className = "explain on " + (ok ? "ok" : "bad");
      quizExplain.textContent = (ok ? "Correct. " : "Not quite. ") + item.explain;
      quizBar.style.width = (((qi + 1) / questions.length) * 100) + "%";
      var progress = quizBar.parentElement;
      if (progress) progress.setAttribute("aria-valuenow", String(qi + 1));
      quizNext.hidden = false;
      quizNext.focus();
    }
    function showResults() {
      quizPlay.hidden = true;
      quizResults.hidden = false;
      quizResults.classList.add("on");
      var rating = ratingFor(score, questions.length);
      document.getElementById("finalScore").textContent = score + "/" + questions.length;
      document.getElementById("finalRating").textContent = rating[0];
      document.getElementById("finalCopy").textContent = rating[1] + " For a building-specific inspection, call (214) 461-8743 or request a consultation.";
      quizProgressLabel.textContent = "Quiz complete";
      quizScoreLabel.textContent = "Score: " + score;
      quizBar.style.width = "100%";
      quizResults.focus();
    }
    quizNext.addEventListener("click", function () {
      if (qi < questions.length - 1) { qi += 1; renderQuestion(); }
      else showResults();
    });
    document.getElementById("quizAgain").addEventListener("click", function () {
      startQuiz();
      quiz.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    });
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        topicFilter = btn.getAttribute("data-topic") || "all";
        filterButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });
        startQuiz();
      });
    });
    bindDailyPlayer({
      dateEl: document.getElementById("dailyTriviaDate"),
      topicEl: document.getElementById("dailyTriviaTopic"),
      kickerEl: document.getElementById("dailyTriviaKicker"),
      titleEl: document.getElementById("dailyTriviaTitle"),
      questionEl: document.getElementById("dailyTriviaQuestion"),
      choicesEl: document.getElementById("dailyTriviaChoices"),
      explainEl: document.getElementById("dailyTriviaExplain"),
      anotherBtn: document.getElementById("dailyTriviaAnother"),
      switchBtn: document.getElementById("dailyTriviaSwitch")
    });
    renderQuestion();
  }

  var triviaModal = document.getElementById("triviaModal");
  var triviaLaunch = document.getElementById("triviaLaunch");
  if (triviaModal && triviaLaunch && triviaApi) {
    var triviaDialog = triviaModal.querySelector(".trivia-dialog");
    var triviaClose = document.getElementById("triviaClose");
    var triviaDone = document.getElementById("triviaDone");
    var triviaBackdrop = document.getElementById("triviaBackdrop");
    var lastFocus = null;
    var popupPlayer = bindDailyPlayer({
      dateEl: document.getElementById("triviaPopupDate"),
      topicEl: document.getElementById("triviaPopupTopic"),
      titleEl: document.getElementById("triviaPopupTitle"),
      questionEl: document.getElementById("triviaPopupQuestion"),
      choicesEl: document.getElementById("triviaPopupChoices"),
      explainEl: document.getElementById("triviaPopupExplain"),
      anotherBtn: document.getElementById("triviaAnother"),
      switchBtn: document.getElementById("triviaSwitchTopic")
    });

    function todayKey() { return triviaApi.localDateKey(); }
    function dismissedToday() {
      try { return localStorage.getItem(DISMISS_KEY) === todayKey(); }
      catch (err) { return false; }
    }
    function rememberDismiss() {
      try { localStorage.setItem(DISMISS_KEY, todayKey()); }
      catch (err) {}
    }
    function focusables() {
      return [].slice.call(triviaDialog.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")).filter(function (el) {
        return !el.disabled && el.offsetParent !== null;
      });
    }
    function setPageInert(on) {
      ["header", "main", "footer", "#toTop", "#triviaLaunch"].forEach(function (sel) {
        var el = document.querySelector(sel);
        if (!el) return;
        if (on) el.setAttribute("inert", "");
        else el.removeAttribute("inert");
      });
    }
    function openTrivia() {
      lastFocus = document.activeElement;
      triviaModal.hidden = false;
      document.body.classList.add("trivia-open");
      triviaLaunch.setAttribute("aria-expanded", "true");
      setPageInert(true);
      if (popupPlayer) popupPlayer.render();
      triviaClose.focus();
    }
    function closeTrivia() {
      triviaModal.hidden = true;
      document.body.classList.remove("trivia-open");
      triviaLaunch.setAttribute("aria-expanded", "false");
      setPageInert(false);
      rememberDismiss();
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
      else triviaLaunch.focus();
    }
    triviaLaunch.addEventListener("click", openTrivia);
    triviaClose.addEventListener("click", closeTrivia);
    triviaDone.addEventListener("click", closeTrivia);
    triviaBackdrop.addEventListener("click", closeTrivia);
    document.addEventListener("keydown", function (e) {
      if (triviaModal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeTrivia();
        return;
      }
      if (e.key !== "Tab") return;
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
    if (!dismissedToday()) {
      window.setTimeout(openTrivia, 1800);
    }
  }

  var form = document.getElementById("assessForm");
  if (form) {
    var formCard = document.getElementById("formCard");
    var success = document.getElementById("formSuccess");
    var successCopy = document.getElementById("successCopy");
    function setErr(id, msg) {
      var el = document.getElementById(id);
      if (el) el.textContent = msg || "";
    }
    function setInvalid(el, on, errId) {
      if (!el) return;
      if (on) {
        el.setAttribute("aria-invalid", "true");
        if (errId) el.setAttribute("aria-describedby", errId);
      } else {
        el.removeAttribute("aria-invalid");
        if (errId && el.getAttribute("aria-describedby") === errId) el.removeAttribute("aria-describedby");
      }
    }
    function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fields = form.elements;
      var services = [].slice.call(form.querySelectorAll("input[name=service]:checked")).map(function (i) { return i.value; });
      var property = fields.property.value;
      var timeline = (form.querySelector("input[name=timeline]:checked") || {}).value;
      var name = fields.name.value.trim();
      var email = fields.email.value.trim();
      var phone = fields.phone.value.trim();
      var location = fields.location.value.trim();
      var ok = true;
      setErr("err-service", "");
      setErr("err-property", "");
      setErr("err-timeline", "");
      setErr("err-contact", "");
      var serviceInputs = form.querySelectorAll("input[name=service]");
      var timelineInputs = form.querySelectorAll("input[name=timeline]");
      serviceInputs.forEach(function (input) { setInvalid(input, !services.length, "err-service"); });
      setInvalid(fields.property, !property, "err-property");
      timelineInputs.forEach(function (input) { setInvalid(input, !timeline, "err-timeline"); });
      setInvalid(fields.name, !name, "err-contact");
      setInvalid(fields.phone, phone.replace(/\D/g, "").length < 10, "err-contact");
      setInvalid(fields.location, !location, "err-contact");
      setInvalid(fields.email, !!(email && !validEmail(email)), "err-contact");
      if (!services.length) { setErr("err-service", "Select at least one service."); ok = false; }
      if (!property) { setErr("err-property", "Select a property type."); ok = false; }
      if (!timeline) { setErr("err-timeline", "Select a project timeline."); ok = false; }
      if (!name || phone.replace(/\D/g, "").length < 10 || !location || (email && !validEmail(email))) {
        setErr("err-contact", "Enter your name, a phone number with at least 10 digits, and the project location. If you include an email, use a valid address.");
        ok = false;
      }
      if (!ok) {
        var firstInvalid = form.querySelector("[aria-invalid='true']");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      successCopy.textContent = "Thank you, " + name + ". Headquarters will follow up on your " + timeline.toLowerCase() + " request for " + services.join(", ") + " at a " + property.toLowerCase() + " property. You can also call (214) 461-8743.";
      formCard.classList.add("done");
      success.classList.add("on");
      success.focus();
    });
    document.getElementById("resetForm").addEventListener("click", function () {
      form.reset();
      formCard.classList.remove("done");
      success.classList.remove("on");
      setErr("err-service", "");
      setErr("err-property", "");
      setErr("err-timeline", "");
      setErr("err-contact", "");
      form.querySelector("input, select, textarea").focus();
    });
  }

  var toTop = document.getElementById("toTop");
  if (toTop) {
    function onScroll() {
      toTop.classList.toggle("show", window.scrollY > 480);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
    onScroll();
  }
})();
