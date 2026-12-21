(function () {
  var ribbon = document.getElementById("ribbon");
  var ribbonClose = document.getElementById("ribbonClose");
  if (ribbon && ribbonClose) {
    try {
      if (sessionStorage.getItem("pa-preview-ribbon") === "off") ribbon.hidden = true;
    } catch (e) {}
    ribbonClose.addEventListener("click", function () {
      ribbon.hidden = true;
      try { sessionStorage.setItem("pa-preview-ribbon", "off"); } catch (e) {}
    });
  }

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
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        setMenu(false);
        menuBtn.focus();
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

  var questions = [
    {
      kicker: "NESHAP inspections",
      q: "Before renovation or demolition of a facility, what does EPA’s asbestos NESHAP generally require?",
      choices: [
        "A visual walkthrough by the general contractor only",
        "A thorough inspection of the affected area for asbestos-containing materials",
        "A radon test in the lowest occupied level",
        "A lead-based paint inspection of every painted surface in the state"
      ],
      answer: 1,
      explain: "EPA’s asbestos NESHAP requires the owner or operator to thoroughly inspect the affected facility, or part of the facility, where demolition or renovation will occur. The inspection should identify asbestos-containing materials before they are disturbed."
    },
    {
      kicker: "NESHAP notification",
      q: "Under EPA NESHAP, how far in advance must written notice generally be submitted before demolition or a covered renovation begins?",
      choices: [
        "24 hours, if the laboratory results are already in hand",
        "10 calendar days, including weekends and holidays",
        "At least 10 working days, not calendar days",
        "Only after the work is complete, with the waste manifests"
      ],
      answer: 2,
      explain: "NESHAP generally requires written notice at least 10 working days before demolition, and before renovation when the amount of regulated asbestos-containing material meets the rule’s threshold. Some states add their own notice rules on top of the federal requirement."
    },
    {
      kicker: "Hidden materials",
      q: "Which group is most often overlooked because the asbestos is not obvious on the surface?",
      choices: [
        "New copper water lines and untreated glass",
        "Floor tile mastic, joint compound, and pipe insulation",
        "Modern PVC drain piping installed after 2010",
        "Stainless steel handrails and aluminum window frames"
      ],
      answer: 1,
      explain: "Asbestos was widely used in less obvious building materials. Floor tile mastic, drywall joint compound, and thermal pipe insulation are common examples that can be disturbed during renovation even when the room looks updated."
    },
    {
      kicker: "Friable vs. non-friable",
      q: "What does “friable” asbestos-containing material mean?",
      choices: [
        "Any material that contains even a trace of asbestos, regardless of condition",
        "Material that can be crumbled, pulverized, or reduced to powder by hand pressure when dry",
        "Only roofing felt that has been painted",
        "A laboratory method used to count airborne fibers"
      ],
      answer: 1,
      explain: "Friable material can be reduced to powder by hand pressure when dry, which makes fiber release more likely. Intact non-friable materials, such as many floor tiles, can still become hazardous if sanded, cut, or crumbled."
    },
    {
      kicker: "AHERA clearance",
      q: "After asbestos abatement, what is typically needed before a regulated work area is cleared for reoccupancy?",
      choices: [
        "A photograph of the empty room and a contractor invoice",
        "A visual inspection plus clearance air sampling that meets the project criteria",
        "A homeowner’s statement that no dust is visible",
        "A radon canister placed in the mechanical room overnight"
      ],
      answer: 1,
      explain: "Clearance is more than a tidy appearance. AHERA and common abatement practice use a visual inspection to confirm remaining debris is gone, plus clearance air sampling to document whether airborne fiber levels meet the applicable criteria before the area is released."
    },
    {
      kicker: "NESHAP demolition",
      q: "Is asbestos demolition notification required only when asbestos has already been found?",
      choices: [
        "Yes. If the inspection finds no asbestos, no demolition notice is needed",
        "No. NESHAP generally requires notification before demolition of a facility even when no asbestos is present",
        "Only schools must notify EPA of demolition",
        "Only if the building is taller than three stories"
      ],
      answer: 1,
      explain: "EPA NESHAP generally requires owners or operators to notify the delegated agency before demolition of a facility, whether or not asbestos is present. Renovation notice depends on the amount of regulated asbestos-containing material to be disturbed."
    },
    {
      kicker: "HUD lead rules",
      q: "Under federal HUD and EPA lead rules, lead-based paint is generally paint or another surface coating with lead at or above:",
      choices: [
        "0.1 mg/cm² or 0.06% by weight",
        "1.0 mg/cm² or 0.5% by weight",
        "5.0 mg/cm² or 5% by weight",
        "Any detectable amount of lead, even a trace"
      ],
      answer: 1,
      explain: "The federal definition of lead-based paint is paint or another surface coating that contains lead equal to or greater than 1.0 mg/cm² or 0.5 percent by weight. HUD and EPA use that threshold for inspections, risk assessments, and many renovation rules."
    },
    {
      kicker: "Radon basics",
      q: "EPA’s recommended action level for indoor radon is:",
      choices: [
        "0.4 pCi/L",
        "4 pCi/L",
        "40 pCi/L",
        "400 pCi/L"
      ],
      answer: 1,
      explain: "EPA recommends taking action to reduce radon when the measured level is 4 pCi/L or higher. Testing is the only way to know a building’s radon level, because the gas is colorless and odorless."
    }
  ];

  var quiz = document.getElementById("quiz");
  if (quiz) {
    var qi = 0, score = 0, locked = false;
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

    function ratingFor(n) {
      if (n === 8) return ["Master of the Mechanical Room", "Perfect score. You know the inspection, notification, and clearance basics that keep U.S. projects moving."];
      if (n >= 6) return ["Site-Ready Professional", "Strong showing. A few details still deserve a second look before the next renovation package."];
      if (n >= 4) return ["Informed Owner", "Solid foundation. A licensed survey and a short call can close the remaining gaps."];
      return ["Needs a Site Walk", "Good start. These rules are easier with a consultant who can match them to a specific building."];
    }
    function renderQuestion() {
      locked = false;
      var item = questions[qi];
      quizPlay.hidden = false;
      quizResults.classList.remove("on");
      quizResults.hidden = true;
      quizKicker.textContent = item.kicker;
      quizQuestion.textContent = item.q;
      quizChoices.replaceChildren();
      item.choices.forEach(function (choice, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = choice;
        btn.addEventListener("click", function () { answer(idx); });
        quizChoices.appendChild(btn);
      });
      quizExplain.className = "explain";
      quizExplain.textContent = "";
      quizNext.hidden = true;
      quizNext.textContent = qi === questions.length - 1 ? "See results" : "Next question";
      quizProgressLabel.textContent = "Question " + (qi + 1) + " of " + questions.length;
      quizScoreLabel.textContent = "Score: " + score;
      quizBar.style.width = ((qi) / questions.length * 100) + "%";
    }
    function answer(idx) {
      if (locked) return;
      locked = true;
      var item = questions[qi];
      var buttons = [].slice.call(quizChoices.querySelectorAll("button"));
      buttons.forEach(function (btn, i) {
        btn.disabled = true;
        if (i === item.answer) btn.classList.add("correct");
        if (i === idx && idx !== item.answer) btn.classList.add("wrong");
      });
      var ok = idx === item.answer;
      if (ok) score += 1;
      quizScoreLabel.textContent = "Score: " + score;
      quizExplain.className = "explain on " + (ok ? "ok" : "bad");
      quizExplain.textContent = (ok ? "Correct. " : "Not quite. ") + item.explain;
      quizBar.style.width = (((qi + 1) / questions.length) * 100) + "%";
      quizNext.hidden = false;
      quizNext.focus();
    }
    function showResults() {
      quizPlay.hidden = true;
      quizResults.hidden = false;
      quizResults.classList.add("on");
      var rating = ratingFor(score);
      document.getElementById("finalScore").textContent = score + "/" + questions.length;
      document.getElementById("finalRating").textContent = rating[0];
      document.getElementById("finalCopy").textContent = rating[1] + " For a building-specific inspection, call (214) 461-8743 or request a consultation.";
      quizProgressLabel.textContent = "Quiz complete";
      quizScoreLabel.textContent = "Score: " + score;
      quizBar.style.width = "100%";
    }
    quizNext.addEventListener("click", function () {
      if (qi < questions.length - 1) { qi += 1; renderQuestion(); }
      else showResults();
    });
    document.getElementById("quizAgain").addEventListener("click", function () {
      qi = 0;
      score = 0;
      renderQuestion();
      quiz.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    renderQuestion();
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
      if (!services.length) { setErr("err-service", "Select at least one service."); ok = false; }
      if (!property) { setErr("err-property", "Select a property type."); ok = false; }
      if (!timeline) { setErr("err-timeline", "Select a project timeline."); ok = false; }
      if (!name || phone.replace(/\D/g, "").length < 10 || !location || (email && !validEmail(email))) {
        setErr("err-contact", "Enter your name, a phone number with at least 10 digits, and the project location. If you include an email, use a valid address.");
        ok = false;
      }
      if (!ok) return;
      successCopy.textContent = "Thank you, " + name + ". This preview captured a " + timeline.toLowerCase() + " request for " + services.join(", ") + " at a " + property.toLowerCase() + " property. No data was sent to a server. You can also call (214) 461-8743.";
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
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    onScroll();
  }
})();
