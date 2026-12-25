/* Regulatory & Economic Impact Analysis Workbench
   Client-side RIA / RFA / APA demonstration. Synthetic inputs only. */
(function () {
  "use strict";

  var HORIZON = 10;
  var BASE_YEAR = 2026;
  var START_YEAR = 2027;
  var EO12866_THRESHOLD = 100e6;
  var UMRA_THRESHOLD = 193e6; /* HHS 2026 Standard RIA Values, inflation-adjusted */
  var PRA_YEAR1_HOURS = 48;
  var PRA_RECURRING_HOURS = 16;

  var PRESETS = {
    low: {
      id: "low",
      name: "Low-Cost Alternative",
      short: "Low-cost",
      entities: 1850,
      capital: 28000,
      recurring: 6200,
      riskReduction: 0.16
    },
    proposed: {
      id: "proposed",
      name: "Proposed Rule (Preferred)",
      short: "Proposed",
      entities: 1850,
      capital: 62000,
      recurring: 14500,
      riskReduction: 0.32
    },
    high: {
      id: "high",
      name: "High-Stringency Alternative",
      short: "High-stringency",
      entities: 2600,
      capital: 110000,
      recurring: 28000,
      riskReduction: 0.45
    }
  };

  var DEFAULTS = {
    preset: "proposed",
    discountRate: 0.02,
    entities: 1850,
    capital: 62000,
    recurring: 14500,
    probability: 0.12,
    consequence: 1.8e9,
    riskReduction: 0.32
  };

  var TIERS = [
    { id: "micro", name: "Micro / owner-operator", small: true, share: 0.18, revenue: 720000, costFactor: 1.25, note: "Short-line and owner-operator freight" },
    { id: "small", name: "Small carrier", small: true, share: 0.27, revenue: 4.2e6, costFactor: 1.12, note: "Regional trucking and Class III rail" },
    { id: "lower", name: "Lower-middle small", small: true, share: 0.22, revenue: 12.5e6, costFactor: 1.06, note: "Multi-terminal regional operators" },
    { id: "upper", name: "Upper small (near SBA ceiling)", small: true, share: 0.15, revenue: 28.0e6, costFactor: 1.0, note: "Approaching the illustrative SBA size ceiling" },
    { id: "large", name: "Not small (Class I / national)", small: false, share: 0.18, revenue: 1.8e9, costFactor: 0.92, note: "Class I railroads, national 3PLs, large fleets" }
  ];

  var COMMENTS = [
    {
      id: "TSA-2026-0142-0004",
      org: "National Freight Rail Association",
      role: "Class I and regional rail trade association",
      topic: "Compliance Cost",
      stance: "Support with Modifications",
      summary: "Supports a performance-based cyber-physical screening standard, but asks TSA to phase capital costs over three years and to credit existing CISA and AAR security programs against duplicative controls.",
      body: "The Association supports modernizing surface freight screening. We request a three-year capital phase-in, mutual recognition of existing OT monitoring investments, and a clearer allocation of costs between railroads and connecting motor carriers.",
      response: "TSA appreciates the Association’s support for a performance-based standard. The Regulatory Impact Analysis already treats Year-1 outlays as capital costs and subsequent years as recurring operations. In the final rule, TSA will consider a limited capital phase-in where it does not materially delay risk reduction. Existing federal and industry programs may be credited only to the extent they meet the rule’s outcome criteria; credit is not automatic. Cost allocation between railroads and connecting carriers will be addressed in the implementation guidance accompanying the final Regulatory Flexibility analysis."
    },
    {
      id: "TSA-2026-0142-0007",
      org: "Coalition of Short Line Railroads",
      role: "Short-line and regional railroad operators",
      topic: "Small Entity Burden",
      stance: "Oppose",
      summary: "Argues that uniform capital requirements would exceed 3 percent of revenue for many Class III railroads and requests a small-entity exemption or delayed compliance date.",
      body: "Most short-line railroads are small entities under SBA size standards. A six-figure screening suite, plus annual testing, would consume a material share of operating revenue. We urge TSA to exempt railroads below a revenue threshold or to provide a five-year delayed compliance date.",
      response: "TSA recognizes that short-line railroads are predominantly small entities and that fixed compliance costs weigh more heavily on smaller revenue bases. The Initial Regulatory Flexibility Analysis screens annualized cost against 1 percent and 3 percent of average small-entity revenue. A blanket exemption would leave a material share of the freight network outside the screening regime. TSA will evaluate less burdensome alternatives for small entities, including delayed compliance, shared-service arrangements, and scaled technical requirements, and will document that consideration in any Final Regulatory Flexibility Analysis."
    },
    {
      id: "TSA-2026-0142-0011",
      org: "Interstate Motor Carrier Alliance",
      role: "Trucking coalition",
      topic: "Compliance Cost",
      stance: "Support with Modifications",
      summary: "Supports screening modernization at intermodal handoffs, but objects to applying rail-oriented capital costs to motor carriers that already maintain FMCSA and C-TPAT programs.",
      body: "Motor carriers support stronger chain-of-custody screening at rail ramps. We ask TSA not to impose rail-specific capital equipment on trucking firms and to treat existing FMCSA and C-TPAT controls as partially satisfying the proposed rule.",
      response: "TSA agrees that the regulated universe includes both rail and motor-carrier entities and that requirements should be tailored to the security function performed. The RIA uses a per-entity cost that can be scaled by alternative. In the final rule, TSA will distinguish rail-yard capital measures from motor-carrier procedural measures and will consider whether existing FMCSA and trusted-trader programs satisfy specific outcomes. Duplicative information collections will be reviewed under the Paperwork Reduction Act."
    },
    {
      id: "TSA-2026-0142-0014",
      org: "Transportation Workers Federation",
      role: "Labor union",
      topic: "Implementation Timeline",
      stance: "Support",
      summary: "Supports the proposed rule and urges TSA to require paid training time, worker consultation on screening procedures, and a compliance date that allows workforce onboarding.",
      body: "Front-line rail and freight workers will operate the new screening systems. We support the proposed alternative and ask TSA to require paid training, worker notice, and a compliance timeline that does not force unpaid overtime during cutover.",
      response: "TSA agrees that effective implementation depends on trained personnel. Training hours are included in the Paperwork Reduction Act burden estimate. The 2027–2036 analysis horizon assumes benefits begin in the first compliance year; a delayed training window would be reflected as a change in the timing of both costs and risk reduction. Worker-consultation procedures will be considered in the preamble discussion of implementation, consistent with applicable labor statutes."
    },
    {
      id: "TSA-2026-0142-0018",
      org: "Independent OT Security Practitioners",
      role: "Cybersecurity engineers",
      topic: "Technical Feasibility",
      stance: "Support with Modifications",
      summary: "Supports the security objective but warns that legacy interlocking, positive train control interfaces, and mixed-vendor yard systems cannot meet a single technical specification on the proposed timeline.",
      body: "Legacy OT environments vary widely. A prescriptive equipment list would be infeasible for many yards. We recommend outcome-based requirements, compensating controls, and an engineering variance process for systems that cannot be patched without safety risk.",
      response: "TSA concurs that surface freight OT environments are heterogeneous. The proposed alternative is framed as a performance standard rather than a single equipment mandate. The high-stringency alternative illustrates the cost of tighter technical uniformity. TSA will retain a variance path for safety-critical legacy systems, provided the entity documents compensating controls and a residual-risk acceptance. Technical feasibility findings will be summarized in the final RIA’s uncertainty discussion."
    },
    {
      id: "TSA-2026-0142-0021",
      org: "Transpacific Shippers Council",
      role: "International shippers",
      topic: "International Trade",
      stance: "Oppose",
      summary: "Warns that additional screening dwell time at inland rail ramps could disrupt just-in-time ocean-rail connections and divert cargo to less regulated gateways.",
      body: "International shippers already comply with CBP, coast-guard, and foreign-port security regimes. Additional inland dwell time would raise inventory costs and could shift discretionary cargo to other North American gateways. We request a trade-impact analysis and mutual recognition of equivalent foreign programs.",
      response: "TSA has considered international trade effects as part of this illustrative analysis. Screening that adds material dwell time can affect landed cost and gateway competition. The preferred alternative is designed to keep incremental dwell within existing ramp windows. TSA will coordinate with CBP on mutual recognition where foreign programs achieve equivalent outcomes, and will discuss trade effects in the preamble consistent with applicable trade-agreement consultation practice. This demonstration is not an official trade finding."
    },
    {
      id: "TSA-2026-0142-0024",
      org: "Owner-Operator Freight Guild",
      role: "Small trucking operators",
      topic: "Small Entity Burden",
      stance: "Oppose",
      summary: "States that owner-operators cannot absorb capital screening costs and asks TSA to place the obligation on facility operators rather than independent drivers.",
      body: "Independent owner-operators operate on thin margins. If each driver must purchase screening credentials or onboard equipment, many will exit intermodal work. Place any capital requirement on the rail ramp or shipper facility, not on the driver.",
      response: "TSA takes seriously the incidence of compliance costs on very small motor carriers. The RFA screener applies a higher effective cost factor to the micro-entity tier precisely because fixed costs are regressive. TSA will consider assigning facility-level capital requirements to ramp and terminal operators, with driver-level duties limited to identity and credential checks already common in the baseline. Any such change would be reflected in the entity count and per-entity cost used in the RIA."
    },
    {
      id: "TSA-2026-0142-0028",
      org: "Continental Rail Systems",
      role: "Class I railroad",
      topic: "Compliance Cost",
      stance: "Support with Modifications",
      summary: "Supports the preferred alternative’s risk-reduction objective, requests clarity on cost recovery through accessorial charges, and asks TSA to publish the break-even risk-reduction calculation.",
      body: "We can implement the preferred alternative if TSA publishes the break-even risk reduction, allows recovery of mandated security costs through existing tariff mechanisms, and avoids overlapping TSA and FRA reporting.",
      response: "TSA routinely uses break-even analysis when threat probabilities are uncertain, consistent with DHS practice. The workbench reports the risk reduction at which discounted benefits equal discounted costs. Cost recovery through private tariffs is a commercial matter outside TSA’s rate authority. Overlapping information collections will be reviewed under the Paperwork Reduction Act so that respondents are not required to submit duplicative reports to TSA and FRA."
    },
    {
      id: "TSA-2026-0142-0031",
      org: "Association of State Freight Offices",
      role: "State transportation agencies",
      topic: "Implementation Timeline",
      stance: "Support",
      summary: "Supports the rule and asks TSA to align compliance dates with state freight-plan cycles and to share screening incident data with state fusion centers.",
      body: "State freight offices support modernization. Please align the compliance date with statewide freight plans and establish a protocol for sharing anonymized incident indicators with state fusion centers.",
      response: "TSA supports coordination with state freight offices. The analysis horizon begins in 2027 to allow a full budget and procurement cycle after a final rule. Information-sharing with fusion centers would be governed by existing DHS privacy and intelligence protocols and is not scored as a private-sector compliance cost in this RIA. State implementation comments will be summarized in the final rule preamble."
    },
    {
      id: "TSA-2026-0142-0035",
      org: "Hazardous Materials Shippers Forum",
      role: "Hazmat shippers and consignees",
      topic: "Technical Feasibility",
      stance: "Support with Modifications",
      summary: "Supports stronger screening for hazmat unit trains, but asks TSA to sequence requirements so that tank-car tracking upgrades are not required on the same date as yard cyber controls.",
      body: "Hazmat shippers support the security objective. Simultaneous tank-car tracking and yard cyber upgrades would strain specialized vendors. Sequence the requirements and publish a technical standard that existing tracking investments can meet.",
      response: "TSA agrees that hazmat movements present elevated consequence and that vendor capacity is a real constraint. Sequencing is one reason the analysis presents a low-cost alternative with a longer effective implementation path and a high-stringency alternative with concurrent requirements. The preferred alternative balances earlier risk reduction against vendor capacity. Technical standards will be written so that qualifying existing tracking investments can be credited toward outcomes."
    }
  ];

  var state = Object.assign({}, DEFAULTS);
  var commentQuery = "";
  var commentTopic = "all";
  var commentStance = "all";
  var rfaFilter = "all";
  var chartMode = "cashflow";

  function $(id) { return document.getElementById(id); }

  function clamp(n, min, max) {
    n = Number(n);
    if (!isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function discountFactor(r, t) {
    return 1 / Math.pow(1 + r, t);
  }

  function annuityFactor(r, n) {
    if (r === 0) return n;
    return (1 - Math.pow(1 + r, -n)) / r;
  }

  function capitalRecoveryFactor(r, n) {
    if (r === 0) return 1 / n;
    var p = Math.pow(1 + r, n);
    return (r * p) / (p - 1);
  }

  function analyze(inputs) {
    var r = inputs.discountRate;
    var N = inputs.entities;
    var cap = inputs.capital;
    var op = inputs.recurring;
    var annualLoss = inputs.probability * inputs.consequence;
    var annualBenefit = annualLoss * inputs.riskReduction;
    var year1Cost = N * cap + N * op;
    var laterCost = N * op;
    var rows = [];
    var pvCost = 0;
    var pvBenefit = 0;
    var pvBaseline = 0;
    var cumNpv = 0;

    for (var t = 1; t <= HORIZON; t++) {
      var cost = t === 1 ? year1Cost : laterCost;
      var benefit = annualBenefit;
      var df = discountFactor(r, t);
      var pvc = cost * df;
      var pvb = benefit * df;
      pvCost += pvc;
      pvBenefit += pvb;
      pvBaseline += annualLoss * df;
      cumNpv += pvb - pvc;
      rows.push({
        year: BASE_YEAR + t,
        t: t,
        cost: cost,
        benefit: benefit,
        df: df,
        pvCost: pvc,
        pvBenefit: pvb,
        net: pvb - pvc,
        cumNpv: cumNpv
      });
    }

    var npv = pvBenefit - pvCost;
    var bcr = pvCost === 0 ? (pvBenefit > 0 ? Infinity : 0) : pvBenefit / pvCost;
    var annualizedCost = pvCost * capitalRecoveryFactor(r, HORIZON);
    var breakEven = pvBaseline === 0 ? Infinity : pvCost / pvBaseline;
    var perEntityPv = (pvCost / Math.max(N, 1));
    var perEntityAnnualized = perEntityPv * capitalRecoveryFactor(r, HORIZON);

    return {
      inputs: inputs,
      annualLoss: annualLoss,
      annualBenefit: annualBenefit,
      year1Cost: year1Cost,
      laterCost: laterCost,
      rows: rows,
      pvCost: pvCost,
      pvBenefit: pvBenefit,
      pvBaseline: pvBaseline,
      npv: npv,
      bcr: bcr,
      annualizedCost: annualizedCost,
      breakEven: breakEven,
      perEntityAnnualized: perEntityAnnualized,
      maxYearCost: year1Cost
    };
  }

  function currentInputs() {
    return {
      discountRate: state.discountRate,
      entities: state.entities,
      capital: state.capital,
      recurring: state.recurring,
      probability: state.probability,
      consequence: state.consequence,
      riskReduction: state.riskReduction
    };
  }

  function presetInputs(preset) {
    return {
      discountRate: state.discountRate,
      entities: preset.entities,
      capital: preset.capital,
      recurring: preset.recurring,
      probability: state.probability,
      consequence: state.consequence,
      riskReduction: preset.riskReduction
    };
  }

  function allocateTiers(N) {
    var counts = TIERS.map(function (tier) {
      return Math.round(tier.share * N);
    });
    var sum = counts.reduce(function (a, b) { return a + b; }, 0);
    counts[counts.length - 1] += N - sum;
    if (counts[counts.length - 1] < 0) counts[counts.length - 1] = 0;
    return counts;
  }

  function rfaResults(result) {
    var counts = allocateTiers(result.inputs.entities);
    var rows = TIERS.map(function (tier, i) {
      var annualized = result.perEntityAnnualized * tier.costFactor;
      var impact = tier.revenue === 0 ? 0 : annualized / tier.revenue;
      return {
        tier: tier,
        count: counts[i],
        annualized: annualized,
        impact: impact,
        over1: impact >= 0.01,
        over3: impact >= 0.03
      };
    });
    var small = rows.filter(function (r) { return r.tier.small; });
    var smallCount = small.reduce(function (a, r) { return a + r.count; }, 0);
    var smallOver1 = small.filter(function (r) { return r.over1; }).reduce(function (a, r) { return a + r.count; }, 0);
    var smallOver3 = small.filter(function (r) { return r.over3; }).reduce(function (a, r) { return a + r.count; }, 0);
    var share1 = smallCount ? smallOver1 / smallCount : 0;
    var share3 = smallCount ? smallOver3 / smallCount : 0;
    var sisnose = smallOver1 >= 100 || share1 >= 0.2;
    return {
      rows: rows,
      smallCount: smallCount,
      smallOver1: smallOver1,
      smallOver3: smallOver3,
      share1: share1,
      share3: share3,
      sisnose: sisnose
    };
  }

  function praResults(result) {
    var N = result.inputs.entities;
    var year1 = N * PRA_YEAR1_HOURS;
    var recurring = N * PRA_RECURRING_HOURS;
    var average = (year1 + recurring * (HORIZON - 1)) / HORIZON;
    return { respondents: N, year1: year1, recurring: recurring, average: average };
  }

  function formatMoney(n, digits) {
    if (!isFinite(n)) return "—";
    var sign = n < 0 ? "-" : "";
    var abs = Math.abs(n);
    if (abs >= 1e9) return sign + "$" + (abs / 1e9).toFixed(digits == null ? 2 : digits) + " billion";
    if (abs >= 1e6) return sign + "$" + (abs / 1e6).toFixed(digits == null ? 1 : digits) + " million";
    if (abs >= 1e3) return sign + "$" + Math.round(abs).toLocaleString("en-US");
    return sign + "$" + abs.toFixed(0);
  }

  function formatMoneyFull(n) {
    if (!isFinite(n)) return "—";
    var sign = n < 0 ? "-" : "";
    return sign + "$" + Math.round(Math.abs(n)).toLocaleString("en-US");
  }

  function formatPct(x, digits) {
    if (!isFinite(x)) return "—";
    return (x * 100).toFixed(digits == null ? 1 : digits) + "%";
  }

  function formatAxis(n) {
    if (!isFinite(n)) return "—";
    var sign = n < 0 ? "-" : "";
    var abs = Math.abs(n);
    if (abs >= 1e9) return sign + "$" + (abs / 1e9).toFixed(1) + "B";
    if (abs >= 1e6) return sign + "$" + Math.round(abs / 1e6) + "M";
    if (abs >= 1e3) return sign + "$" + Math.round(abs / 1e3) + "k";
    return sign + "$" + Math.round(abs);
  }

  function formatNum(n, digits) {
    if (!isFinite(n)) return "—";
    return n.toLocaleString("en-US", { maximumFractionDigits: digits == null ? 2 : digits, minimumFractionDigits: digits == null ? 0 : digits });
  }

  function setText(id, value) {
    var el = $(id);
    if (el) el.textContent = value;
  }

  function kpiClass(el, kind) {
    if (!el) return;
    el.classList.remove("is-good", "is-warn", "is-bad");
    if (kind) el.classList.add(kind);
  }

  function syncControls() {
    $("entities").value = state.entities;
    $("entities-num").value = state.entities;
    $("capital").value = state.capital;
    $("capital-num").value = state.capital;
    $("recurring").value = state.recurring;
    $("recurring-num").value = state.recurring;
    $("probability").value = Math.round(state.probability * 1000) / 10;
    $("probability-num").value = Math.round(state.probability * 1000) / 10;
    $("consequence").value = state.consequence / 1e6;
    $("consequence-num").value = state.consequence / 1e6;
    $("risk").value = Math.round(state.riskReduction * 1000) / 10;
    $("risk-num").value = Math.round(state.riskReduction * 1000) / 10;
    document.querySelectorAll("[data-rate]").forEach(function (btn) {
      var on = Number(btn.getAttribute("data-rate")) === state.discountRate;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll("[data-preset]").forEach(function (btn) {
      var on = btn.getAttribute("data-preset") === state.preset;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    setText("entities-out", formatNum(state.entities, 0));
    setText("capital-out", formatMoneyFull(state.capital));
    setText("recurring-out", formatMoneyFull(state.recurring));
    setText("probability-out", formatPct(state.probability, 1));
    setText("consequence-out", formatMoney(state.consequence));
    setText("risk-out", formatPct(state.riskReduction, 1));
    setText("rate-note", state.discountRate === 0.02
      ? "2% is the default social discount rate in the 2023 revision of OMB Circular A-4."
      : state.discountRate === 0.03
        ? "3% is the traditional consumption rate still used as a sensitivity case."
        : "7% is the traditional real return on private capital, used as a sensitivity case.");
  }

  function detectPreset() {
    var keys = Object.keys(PRESETS);
    for (var i = 0; i < keys.length; i++) {
      var p = PRESETS[keys[i]];
      if (p.entities === state.entities && p.capital === state.capital && p.recurring === state.recurring && Math.abs(p.riskReduction - state.riskReduction) < 1e-9) {
        return p.id;
      }
    }
    return "custom";
  }

  function renderKpis(result) {
    setText("kpi-pv-cost", formatMoney(result.pvCost));
    setText("kpi-pv-benefit", formatMoney(result.pvBenefit));
    setText("kpi-npv", formatMoney(result.npv));
    setText("kpi-bcr", isFinite(result.bcr) ? result.bcr.toFixed(2) : "—");
    setText("kpi-ann-cost", formatMoney(result.annualizedCost));
    setText("kpi-breakeven", formatPct(result.breakEven, 1));
    kpiClass($("kpi-npv-card"), result.npv >= 0 ? "is-good" : "is-bad");
    kpiClass($("kpi-bcr-card"), result.bcr >= 1 ? "is-good" : "is-bad");
    var beCard = $("kpi-breakeven-card");
    if (result.breakEven > 1) kpiClass(beCard, "is-bad");
    else if (result.inputs.riskReduction + 1e-12 >= result.breakEven) kpiClass(beCard, "is-good");
    else kpiClass(beCard, "is-warn");
    setText("breakeven-note", result.breakEven > 1
      ? "Break-even exceeds 100%: even complete elimination of the modeled loss would not cover discounted costs."
      : result.inputs.riskReduction >= result.breakEven
        ? "Modeled risk reduction meets or exceeds the break-even threshold, so NPV is non-negative."
        : "Modeled risk reduction is below break-even. Benefits would need to reach " + formatPct(result.breakEven, 1) + " to justify discounted costs.");
    setText("alt-label", state.preset === "custom" ? "Custom scenario" : PRESETS[state.preset].name);
  }

  function renderTable(result) {
    var body = $("cf-body");
    body.innerHTML = result.rows.map(function (row) {
      return "<tr>" +
        "<td>" + row.year + "</td>" +
        "<td>" + formatMoneyFull(row.cost) + "</td>" +
        "<td>" + formatMoneyFull(row.benefit) + "</td>" +
        "<td>" + row.df.toFixed(4) + "</td>" +
        "<td>" + formatMoneyFull(row.pvCost) + "</td>" +
        "<td>" + formatMoneyFull(row.pvBenefit) + "</td>" +
        "<td>" + formatMoneyFull(row.cumNpv) + "</td>" +
        "</tr>";
    }).join("");
    setText("cf-total-cost", formatMoneyFull(result.pvCost));
    setText("cf-total-benefit", formatMoneyFull(result.pvBenefit));
    setText("cf-total-npv", formatMoneyFull(result.npv));
  }

  function svgEl(name, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }

  function renderChart(result) {
    var host = $("ria-chart");
    host.innerHTML = "";
    var w = Math.max(320, Math.round(host.clientWidth || 760));
    var h = Math.max(260, Math.round(w * 0.48));
    var compact = w < 520;
    var padL = compact ? 46 : 58, padR = 14, padT = 18, padB = 42;
    var font = compact ? 11 : 12;
    var svg = svgEl("svg", { viewBox: "0 0 " + w + " " + h, role: "img", "aria-labelledby": "chart-title chart-desc" });
    var title = svgEl("title", { id: "chart-title" });
    var desc = svgEl("desc", { id: "chart-desc" });

    if (chartMode === "alts") {
      title.textContent = "Net present value by regulatory alternative";
      desc.textContent = "Bar chart comparing NPV of the low-cost, proposed, and high-stringency alternatives at the current discount rate and baseline risk.";
      svg.appendChild(title);
      svg.appendChild(desc);
      var alts = ["low", "proposed", "high"].map(function (id) {
        return { id: id, name: PRESETS[id].short, result: analyze(presetInputs(PRESETS[id])) };
      });
      var values = alts.map(function (a) { return a.result.npv; });
      var maxAbs = Math.max.apply(null, values.map(Math.abs).concat([1]));
      var zeroY = padT + (h - padT - padB) / 2;
      var scale = ((h - padT - padB) / 2 - 8) / maxAbs;
      svg.appendChild(svgEl("line", { x1: padL, y1: zeroY, x2: w - padR, y2: zeroY, stroke: "rgba(15,55,65,.28)", "stroke-width": "1.5" }));
      alts.forEach(function (alt, i) {
        var gap = (w - padL - padR) / 3;
        var bw = Math.min(90, gap * 0.55);
        var x = padL + gap * i + (gap - bw) / 2;
        var val = alt.result.npv;
        var bh = Math.abs(val) * scale;
        var y = val >= 0 ? zeroY - bh : zeroY;
        var fill = alt.id === "proposed" ? "#0f766e" : alt.id === "low" ? "#14b8a6" : "#B45309";
        svg.appendChild(svgEl("rect", { x: x, y: y, width: bw, height: Math.max(bh, 1), rx: 6, fill: fill }));
        var label = svgEl("text", { x: x + bw / 2, y: h - 16, "text-anchor": "middle", fill: "#334155", "font-size": String(font), "font-family": "Inter, sans-serif" });
        label.textContent = alt.name;
        svg.appendChild(label);
        var vlabel = svgEl("text", { x: x + bw / 2, y: val >= 0 ? y - 8 : y + bh + 16, "text-anchor": "middle", fill: "#0f172a", "font-size": String(font), "font-weight": "600", "font-family": "Inter, sans-serif" });
        vlabel.textContent = formatMoney(val, 1);
        svg.appendChild(vlabel);
      });
    } else {
      title.textContent = "Discounted annual costs and benefits, 2027–2036";
      desc.textContent = "Grouped bars of present-value costs and benefits by year, with a line for cumulative net present value.";
      svg.appendChild(title);
      svg.appendChild(desc);
      var maxBar = Math.max.apply(null, result.rows.map(function (r) { return Math.max(r.pvCost, r.pvBenefit); }).concat([1]));
      var maxCum = Math.max.apply(null, result.rows.map(function (r) { return Math.abs(r.cumNpv); }).concat([1]));
      var innerW = w - padL - padR;
      var innerH = h - padT - padB;
      var groupW = innerW / HORIZON;
      for (var g = 0; g <= 4; g++) {
        var gy = padT + innerH * (g / 4);
        svg.appendChild(svgEl("line", { x1: padL, y1: gy, x2: w - padR, y2: gy, stroke: "rgba(15,23,42,.08)" }));
        var gl = svgEl("text", { x: padL - 6, y: gy + 4, "text-anchor": "end", fill: "#334155", "font-size": String(compact ? 10 : 11), "font-family": "Inter, sans-serif" });
        gl.textContent = formatAxis(maxBar * (1 - g / 4));
        svg.appendChild(gl);
      }
      var linePts = [];
      result.rows.forEach(function (row, i) {
        var x0 = padL + i * groupW;
        var cH = (row.pvCost / maxBar) * innerH;
        var bH = (row.pvBenefit / maxBar) * innerH;
        var barW = Math.max(4, groupW * 0.32);
        svg.appendChild(svgEl("rect", { x: x0 + groupW * 0.12, y: padT + innerH - cH, width: barW, height: cH, rx: 2, fill: "#B45309" }));
        svg.appendChild(svgEl("rect", { x: x0 + groupW * 0.12 + barW + 2, y: padT + innerH - bH, width: barW, height: bH, rx: 2, fill: "#0f766e" }));
        var yl = padT + innerH / 2 - (row.cumNpv / maxCum) * (innerH / 2 - 8);
        linePts.push((x0 + groupW / 2) + "," + yl);
        var xl = svgEl("text", { x: x0 + groupW / 2, y: h - 14, "text-anchor": "middle", fill: "#334155", "font-size": String(compact ? 10 : 11), "font-family": "Inter, sans-serif" });
        xl.textContent = compact && i % 2 ? "" : String(row.year).slice(2);
        svg.appendChild(xl);
      });
      svg.appendChild(svgEl("polyline", { points: linePts.join(" "), fill: "none", stroke: "#1e3a8a", "stroke-width": "2.2", "stroke-linejoin": "round", "stroke-linecap": "round" }));
    }
    host.appendChild(svg);
    var summary = $("chart-summary");
    if (summary) {
      summary.textContent = chartMode === "alts"
        ? "Bar chart of net present value by regulatory alternative. The cash-flow table lists yearly figures for the active scenario."
        : "Grouped bars of present-value costs and benefits by year, with a line for cumulative net present value. The cash-flow table below lists the same figures.";
    }
  }

  function renderRfa(result) {
    var rfa = rfaResults(result);
    var body = $("rfa-body");
    var rows = rfa.rows.filter(function (row) {
      if (rfaFilter === "small") return row.tier.small;
      if (rfaFilter === "over1") return row.over1;
      if (rfaFilter === "over3") return row.over3;
      return true;
    });
    body.innerHTML = rows.map(function (row) {
      var badges = [];
      if (row.over3) badges.push('<span class="badge badge-bad">≥ 3% revenue</span>');
      else if (row.over1) badges.push('<span class="badge badge-warn">≥ 1% revenue</span>');
      else badges.push('<span class="badge badge-ok">Below 1%</span>');
      if (row.tier.small) badges.push('<span class="badge">Small entity</span>');
      return "<tr>" +
        "<td><strong>" + row.tier.name + "</strong><span class=\"cell-note\">" + row.tier.note + "</span></td>" +
        "<td>" + formatNum(row.count, 0) + "</td>" +
        "<td>" + formatMoney(row.tier.revenue) + "</td>" +
        "<td>" + formatMoneyFull(row.annualized) + "</td>" +
        "<td>" + formatPct(row.impact, 2) + "</td>" +
        "<td>" + badges.join(" ") + "</td>" +
        "</tr>";
    }).join("") || '<tr><td colspan="6">No tiers match this filter.</td></tr>';

    setText("rfa-small-count", formatNum(rfa.smallCount, 0));
    setText("rfa-over1", formatNum(rfa.smallOver1, 0) + " (" + formatPct(rfa.share1, 0) + ")");
    setText("rfa-over3", formatNum(rfa.smallOver3, 0) + " (" + formatPct(rfa.share3, 0) + ")");
    var banner = $("rfa-banner");
    banner.classList.toggle("is-alert", rfa.sisnose);
    banner.classList.toggle("is-ok", !rfa.sisnose);
    banner.innerHTML = rfa.sisnose
      ? "<strong>SISNOSE screen triggered.</strong> Annualized compliance cost meets or exceeds 1% of revenue for a substantial number of small entities. An IRFA would be prepared with the NPRM, and a FRFA with the final rule, unless the agency certifies no significant impact."
      : "<strong>SISNOSE screen not triggered</strong> under the illustrative 1% / 20% convention. TSA could consider certifying that the rule would not have a significant economic impact on a substantial number of small entities, subject to record evidence.";
    setText("rfa-cost-note", "Per-entity annualized cost is " + formatMoneyFull(result.perEntityAnnualized) + " before tier cost factors. Micro and small tiers carry a modest fixed-cost premium.");
    return rfa;
  }

  function filteredComments() {
    var q = commentQuery.trim().toLowerCase();
    return COMMENTS.filter(function (c) {
      if (commentTopic !== "all" && c.topic !== commentTopic) return false;
      if (commentStance !== "all" && c.stance !== commentStance) return false;
      if (!q) return true;
      var hay = (c.id + " " + c.org + " " + c.role + " " + c.topic + " " + c.stance + " " + c.summary + " " + c.body).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderComments() {
    var list = filteredComments();
    setText("comment-count", list.length + " of " + COMMENTS.length + " comments");
    var host = $("comment-list");
    if (!list.length) {
      host.innerHTML = '<p class="empty-note">No comments match the current search and filters.</p>';
      return;
    }
    host.innerHTML = list.map(function (c) {
      var stanceClass = c.stance === "Support" ? "badge-ok" : c.stance === "Oppose" ? "badge-bad" : "badge-warn";
      return '<article class="comment-card">' +
        '<header class="comment-head">' +
          '<div><p class="comment-id">' + c.id + "</p><h3>" + c.org + "</h3><p class=\"comment-role\">" + c.role + "</p></div>" +
          '<div class="comment-badges"><span class="badge">' + c.topic + '</span><span class="badge ' + stanceClass + '">' + c.stance + "</span></div>" +
        "</header>" +
        "<p>" + c.summary + "</p>" +
        '<details><summary>Full comment excerpt</summary><p>' + c.body + "</p></details>" +
        '<details class="response"><summary>Draft agency response synopsis</summary><p>' + c.response + "</p></details>" +
        "</article>";
    }).join("");
  }

  function statusBadge(ok, yes, no) {
    return '<span class="badge ' + (ok ? "badge-warn" : "badge-ok") + '">' + (ok ? yes : no) + "</span>";
  }

  function renderMatrix(result, rfa) {
    var pra = praResults(result);
    var eoSig = result.annualizedCost >= EO12866_THRESHOLD || result.maxYearCost >= EO12866_THRESHOLD;
    var umra = result.maxYearCost >= UMRA_THRESHOLD || result.laterCost >= UMRA_THRESHOLD;
    var trade = COMMENTS.some(function (c) { return c.topic === "International Trade"; });
    var rows = [
      ["E.O. 12866", "Significant regulatory action / OIRA review", eoSig ? "Economically significant screen met (annualized or Year-1 cost ≥ $100 million). OIRA review would be required." : "Below the $100 million economically significant screen on current inputs. Still a significant action if it raises novel policy issues.", eoSig],
      ["OMB Circular A-4", "Alternatives, discounting, and uncertainty", "Three alternatives are compared. Costs and benefits are discounted at " + formatPct(state.discountRate, 0) + ". Break-even risk reduction is " + formatPct(result.breakEven, 1) + ".", false],
      ["Regulatory Flexibility Act", "IRFA / FRFA or certification", rfa.sisnose ? "SISNOSE screen triggered. IRFA at proposal and FRFA at final, unless a supported certification is made." : "SISNOSE screen not triggered on the illustrative 1% revenue convention.", rfa.sisnose],
      ["Administrative Procedure Act", "Informal notice-and-comment", COMMENTS.length + " synthetic comments are indexed by topic and stance, with draft preamble-style responses.", false],
      ["Paperwork Reduction Act", "Information collection burden", formatNum(pra.respondents, 0) + " respondents; " + formatNum(pra.year1, 0) + " Year-1 hours; " + formatNum(pra.recurring, 0) + " recurring hours per year; " + formatNum(Math.round(pra.average), 0) + " average annual hours.", true],
      ["Unfunded Mandates Reform Act", "Private-sector threshold", umra ? "Year-1 or recurring private-sector cost meets or exceeds the illustrative 2026 UMRA threshold of $193 million." : "Private-sector expenditures remain below the illustrative 2026 UMRA threshold of $193 million.", umra],
      ["International trade", "Trade and gateway effects", trade ? "Docket includes international-shipper comments on dwell time and gateway diversion. Trade effects would be discussed in the preamble." : "No trade comments in the current index.", false]
    ];
    $("matrix-body").innerHTML = rows.map(function (row) {
      return "<tr><td><strong>" + row[0] + "</strong><span class=\"cell-note\">" + row[1] + "</span></td><td>" + row[2] + "</td><td>" + statusBadge(row[3], "Heightened review", "Standard path") + "</td></tr>";
    }).join("");
    setText("pra-hours", formatNum(Math.round(pra.average), 0));
    setText("pra-respondents", formatNum(pra.respondents, 0));
    return { pra: pra, eoSig: eoSig, umra: umra };
  }

  function renderBrief(result, rfa, flags) {
    var alt = state.preset === "custom" ? "Custom scenario" : PRESETS[state.preset].name;
    $("brief-body").innerHTML =
      "<p><strong>Scenario.</strong> Illustrative Transportation Security Rulemaking — Surface Freight &amp; Rail Cyber-Physical Screening Modernization (10-year horizon, 2027–2036).</p>" +
      "<p><strong>Analyst.</strong> Qaseem Wajd, M.A. Applied Economics. Experience includes the Federal Reserve, Booz Allen Hamilton, and Context Labs. Secret clearance.</p>" +
      "<p><strong>Selected alternative.</strong> " + alt + ". Discount rate " + formatPct(state.discountRate, 0) + ". " + formatNum(state.entities, 0) + " regulated entities. Year-1 capital " + formatMoneyFull(state.capital) + " per entity; recurring " + formatMoneyFull(state.recurring) + " per entity per year.</p>" +
      "<ul>" +
        "<li>Present-value costs: " + formatMoney(result.pvCost) + "</li>" +
        "<li>Present-value benefits: " + formatMoney(result.pvBenefit) + "</li>" +
        "<li>Net present value: " + formatMoney(result.npv) + "</li>" +
        "<li>Benefit-cost ratio: " + (isFinite(result.bcr) ? result.bcr.toFixed(2) : "—") + "</li>" +
        "<li>Annualized cost: " + formatMoney(result.annualizedCost) + "</li>" +
        "<li>Break-even risk reduction: " + formatPct(result.breakEven, 1) + " (modeled reduction " + formatPct(state.riskReduction, 1) + ")</li>" +
        "<li>RFA: " + (rfa.sisnose ? "SISNOSE screen triggered" : "SISNOSE screen not triggered") + "; " + formatNum(rfa.smallOver1, 0) + " small entities at or above 1% of revenue</li>" +
        "<li>PRA: " + formatNum(flags.pra.respondents, 0) + " respondents, " + formatNum(Math.round(flags.pra.average), 0) + " average annual burden hours</li>" +
        "<li>E.O. 12866 economically significant screen: " + (flags.eoSig ? "met" : "not met") + "</li>" +
        "<li>UMRA private-sector screen ($193 million): " + (flags.umra ? "met" : "not met") + "</li>" +
      "</ul>" +
      "<p class=\"fine\">Synthetic portfolio demonstration built on illustrative data for regulatory-economics methodology showcase only. Not an official TSA, DHS, or federal filing, and not legal advice.</p>";
  }

  function render() {
    state.preset = detectPreset();
    syncControls();
    var result = analyze(currentInputs());
    renderKpis(result);
    renderTable(result);
    renderChart(result);
    var rfa = renderRfa(result);
    renderComments();
    var flags = renderMatrix(result, rfa);
    renderBrief(result, rfa, flags);
    window.RIA_STATE = { state: state, result: result, rfa: rfa, flags: flags };
  }

  function bindPair(rangeId, numId, key, transformIn, transformOut) {
    var range = $(rangeId);
    var num = $(numId);
    function apply(raw) {
      state[key] = transformIn(raw);
      render();
    }
    range.addEventListener("input", function () { apply(range.value); });
    num.addEventListener("change", function () { apply(num.value); });
  }

  function applyPreset(id) {
    var p = PRESETS[id];
    if (!p) return;
    state.preset = id;
    state.entities = p.entities;
    state.capital = p.capital;
    state.recurring = p.recurring;
    state.riskReduction = p.riskReduction;
    render();
  }

  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    function navFocusables() {
      if (!nav) return [];
      return [toggle].concat(Array.prototype.slice.call(nav.querySelectorAll("a[href]")));
    }
    function closeNav() {
      if (!toggle || !nav) return;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    }
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        if (open) closeNav();
        else {
          toggle.setAttribute("aria-expanded", "true");
          toggle.setAttribute("aria-label", "Close menu");
          nav.classList.add("is-open");
          document.body.classList.add("nav-open");
          var first = nav.querySelector("a[href]");
          if (first) first.focus();
        }
      });
      nav.addEventListener("click", function (e) {
        if (e.target.closest("a")) closeNav();
      });
      document.addEventListener("keydown", function (e) {
        if (!nav.classList.contains("is-open")) return;
        if (e.key === "Escape") {
          closeNav();
          toggle.focus();
          return;
        }
        if (e.key !== "Tab") return;
        var items = navFocusables().filter(Boolean);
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
      window.matchMedia("(min-width: 1080px)").addEventListener("change", closeNav);
    }
    var header = document.querySelector(".site-header");
    window.addEventListener("scroll", function () {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    }, { passive: true });
  }

  function init() {
    document.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () { applyPreset(btn.getAttribute("data-preset")); });
    });
    document.querySelectorAll("[data-rate]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.discountRate = Number(btn.getAttribute("data-rate"));
        render();
      });
    });
    bindPair("entities", "entities-num", "entities", function (v) { return Math.round(clamp(v, 200, 6000)); });
    bindPair("capital", "capital-num", "capital", function (v) { return Math.round(clamp(v, 5000, 250000)); });
    bindPair("recurring", "recurring-num", "recurring", function (v) { return Math.round(clamp(v, 1000, 80000)); });
    bindPair("probability", "probability-num", "probability", function (v) { return clamp(v, 1, 50) / 100; });
    bindPair("consequence", "consequence-num", "consequence", function (v) { return clamp(v, 100, 8000) * 1e6; });
    bindPair("risk", "risk-num", "riskReduction", function (v) { return clamp(v, 1, 80) / 100; });

    document.querySelectorAll("[data-chart]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        chartMode = btn.getAttribute("data-chart");
        document.querySelectorAll("[data-chart]").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        renderChart(analyze(currentInputs()));
      });
    });

    document.querySelectorAll("[data-rfa-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        rfaFilter = btn.getAttribute("data-rfa-filter");
        document.querySelectorAll("[data-rfa-filter]").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        renderRfa(analyze(currentInputs()));
      });
    });

    $("comment-search").addEventListener("input", function () {
      commentQuery = this.value;
      renderComments();
    });
    $("comment-topic").addEventListener("change", function () {
      commentTopic = this.value;
      renderComments();
    });
    $("comment-stance").addEventListener("change", function () {
      commentStance = this.value;
      renderComments();
    });
    $("print-brief").addEventListener("click", function () { window.print(); });

    initNav();
    render();
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        renderChart(analyze(currentInputs()));
      }, 120);
    });
  }

  window.RIA = {
    PRESETS: PRESETS,
    DEFAULTS: DEFAULTS,
    analyze: analyze,
    rfaResults: rfaResults,
    praResults: praResults,
    annuityFactor: annuityFactor,
    capitalRecoveryFactor: capitalRecoveryFactor
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
