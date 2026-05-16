const accounts = [
  {
    id: "acme-footwear",
    name: "Acme Footwear",
    vertical: "Footwear",
    stage: "sales-ready",
    stageLabel: "Team adoption, sales-ready",
    score: 86,
    pipeline: 180000,
    users: 11,
    activeUsers: 8,
    proUsers: 3,
    sharedWorkspaces: 6,
    exports: 42,
    fusionExports: 7,
    pricingViews: 2,
    similarity: "Looks like 8 prior footwear accounts before Enterprise conversion",
    similarityIntro:
      "86 means this account matches most of the signals seen in past self-serve accounts before they became Enterprise customers. The score is a weighted match, not a black-box prediction.",
    scoreFactors: [
      {
        name: "Company spread",
        points: 22,
        max: 25,
        current: "11 people from the same company",
        benchmark: "Past upgrades usually crossed 6+ active coworkers.",
      },
      {
        name: "Repeat usage",
        points: 18,
        max: 20,
        current: "8 weekly active people",
        benchmark: "Converted accounts used Vizcom repeatedly, not once.",
      },
      {
        name: "Team collaboration",
        points: 17,
        max: 20,
        current: "6 shared workspaces",
        benchmark: "Shared workspaces often appeared before team plans.",
      },
      {
        name: "Workflow depth",
        points: 13,
        max: 15,
        current: "42 files exported, 7 Fusion exports",
        benchmark: "Exports suggest work is leaving Vizcom for real review or CAD flow.",
      },
      {
        name: "Buying intent",
        points: 8,
        max: 10,
        current: "2 Enterprise or pricing views",
        benchmark: "Commercial page visits often preceded sales conversations.",
      },
      {
        name: "Vertical fit",
        points: 8,
        max: 10,
        current: "Footwear design team",
        benchmark: "Footwear is one of Vizcom's clearest enterprise use cases.",
      },
    ],
    pastCases: [
      {
        name: "StrideWorks Footwear",
        outcome: "Converted in 53 days",
        path: "1 designer -> 7 active coworkers -> team pilot -> Enterprise workspace",
      },
      {
        name: "Forma Athletic",
        outcome: "Converted after security review",
        path: "3 paid users -> shared concepts -> pricing visit -> single sign-on and billing review",
      },
      {
        name: "North Trail Gear",
        outcome: "Expanded after pilot",
        path: "Footwear team used exports heavily, then rolled out to color/material review.",
      },
    ],
    champion: "Senior footwear designer, active 18 days this month",
    buyers: ["Head of Footwear Design", "Design Operations", "IT / Security"],
    action:
      "Route to an enterprise sales rep within 48 hours. Start with the active designer as the internal champion, then ask for an intro to the Head of Footwear Design.",
    tags: ["Enterprise sales rep", "Footwear playbook", "Team workspace demo"],
    reasons: [
      "11 users share the same company domain.",
      "Three paid individual seats and six shared workspaces indicate team-level usage.",
      "High export volume and Fusion activity suggest workflow depth.",
      "Enterprise pricing was viewed twice in the last seven days.",
    ],
    message:
      "Open with the usage pattern: several footwear designers are already working in Vizcom. Ask whether colorway reviews, shared concept boards, or approvals are getting hard to manage across individual accounts.",
    crm: {
      status: "Product-qualified account",
      owner: "Enterprise sales rep",
      sequence: "Footwear expansion",
      next: "Champion email",
    },
    timeline: [
      ["Group", "11 users from one company domain are grouped into Acme Footwear."],
      ["Measure", "Usage is recurring, collaborative, and tied to exports."],
      ["Compare", "Pattern resembles prior footwear upgrades."],
      ["Brief", "Champion, buyer map, objections, and demo angle are generated."],
      ["Route", "Account is sent to an enterprise sales rep."],
    ],
  },
  {
    id: "nova-auto",
    name: "Nova Auto Studio",
    vertical: "Automotive",
    stage: "nurture",
    stageLabel: "Power users, not sales-ready",
    score: 68,
    pipeline: 90000,
    users: 2,
    activeUsers: 2,
    proUsers: 1,
    sharedWorkspaces: 1,
    exports: 35,
    fusionExports: 12,
    pricingViews: 0,
    similarity: "Strong workflow signal, weak company spread",
    similarityIntro:
      "68 means the account has serious product usage, but it does not yet look like past Enterprise conversions because the activity is concentrated in two users.",
    scoreFactors: [
      {
        name: "Company spread",
        points: 14,
        max: 25,
        current: "2 people from the same company",
        benchmark: "Past upgrades usually had a broader group before sales outreach.",
      },
      {
        name: "Repeat usage",
        points: 20,
        max: 20,
        current: "2 weekly active power users",
        benchmark: "Repeat use is strong, even if the group is small.",
      },
      {
        name: "Team collaboration",
        points: 9,
        max: 20,
        current: "1 shared workspace",
        benchmark: "Most converted accounts had several shared workspaces.",
      },
      {
        name: "Workflow depth",
        points: 15,
        max: 15,
        current: "35 files exported, 12 Fusion exports",
        benchmark: "Fusion exports are a strong sign of real design workflow.",
      },
      {
        name: "Buying intent",
        points: 0,
        max: 10,
        current: "No pricing or Enterprise visits",
        benchmark: "No commercial intent has appeared yet.",
      },
      {
        name: "Vertical fit",
        points: 10,
        max: 10,
        current: "Automotive concept team",
        benchmark: "Automotive is a strong target vertical.",
      },
    ],
    pastCases: [
      {
        name: "Apex Mobility",
        outcome: "Converted only after team spread",
        path: "2 power users stayed in nurture until 9 more teammates joined.",
      },
      {
        name: "Vector Auto Lab",
        outcome: "Sales-ready after review invite",
        path: "Fusion exports rose first, then shared review workspaces triggered outreach.",
      },
      {
        name: "Signal Motors",
        outcome: "Did not convert",
        path: "Heavy solo usage stayed with one concept designer and never reached a buyer.",
      },
    ],
    champion: "Concept designer using 3D and Fusion exports heavily",
    buyers: ["Studio Design Lead", "Advanced Concepts Manager"],
    action:
      "Do not route to hard sales yet. Send advanced workflow content and ask whether the designer collaborates with a broader concept team.",
    tags: ["Nurture", "Automotive content", "Fusion workflow"],
    reasons: [
      "Two users are highly active, but company-wide adoption is not visible.",
      "Fusion exports are strong, which indicates serious workflow use.",
      "No enterprise pricing, trust, or billing intent has appeared yet.",
      "This may be a future expansion account if more teammates join.",
    ],
    message:
      "Send a practical Fusion workflow tip and ask whether anyone else reviews or edits the designer's concepts. Do not pitch Enterprise until more coworkers show up.",
    crm: {
      status: "Nurture",
      owner: "PLG lifecycle",
      sequence: "Automotive workflow",
      next: "Send use-case guide",
    },
    timeline: [
      ["Group", "Two users are grouped into Nova Auto Studio."],
      ["Measure", "Usage is deep but isolated to a small user set."],
      ["Compare", "Prior enterprise upgrades had broader team spread."],
      ["Brief", "Agent recommends education and internal-advocate discovery."],
      ["Route", "Account stays in lifecycle nurture."],
    ],
  },
  {
    id: "kinetic-housewares",
    name: "Kinetic Housewares",
    vertical: "Industrial design",
    stage: "sales-ready",
    stageLabel: "Enterprise intent",
    score: 81,
    pipeline: 140000,
    users: 7,
    activeUsers: 5,
    proUsers: 2,
    sharedWorkspaces: 4,
    exports: 28,
    fusionExports: 4,
    pricingViews: 3,
    similarity: "Matches consumer-products accounts that upgraded after pilots",
    similarityIntro:
      "81 means this account looks close to past consumer-product accounts that became Enterprise customers after a focused team pilot.",
    scoreFactors: [
      {
        name: "Company spread",
        points: 18,
        max: 25,
        current: "7 people from the same company",
        benchmark: "Past pilot accounts usually had 5-10 active people.",
      },
      {
        name: "Repeat usage",
        points: 16,
        max: 20,
        current: "5 weekly active people",
        benchmark: "Steady weekly use mattered more than one-week spikes.",
      },
      {
        name: "Team collaboration",
        points: 15,
        max: 20,
        current: "4 shared workspaces",
        benchmark: "Multiple review spaces suggested a team workflow.",
      },
      {
        name: "Workflow depth",
        points: 13,
        max: 15,
        current: "28 files exported, 4 Fusion exports",
        benchmark: "Exports show concepts are being used outside Vizcom.",
      },
      {
        name: "Buying intent",
        points: 9,
        max: 10,
        current: "3 pricing or Enterprise views",
        benchmark: "Repeated commercial visits are a strong trigger.",
      },
      {
        name: "Vertical fit",
        points: 10,
        max: 10,
        current: "Industrial design team",
        benchmark: "This is a core Vizcom use case.",
      },
    ],
    pastCases: [
      {
        name: "Hearthline Products",
        outcome: "Converted after 30-day pilot",
        path: "Designers invited reviewers, then design ops asked for billing controls.",
      },
      {
        name: "ObjectWorks Studio",
        outcome: "Enterprise plan after procurement",
        path: "Shared workspaces and pricing visits led to a controlled pilot.",
      },
      {
        name: "Mira Home",
        outcome: "Expanded to two teams",
        path: "Industrial design used exports for reviews, then packaging joined.",
      },
    ],
    champion: "Industrial designer who invited two reviewers",
    buyers: ["Director of Industrial Design", "Design Operations", "Procurement"],
    action:
      "Mark this as a product-qualified account and offer a team pilot focused on design review speed and controlled asset sharing.",
    tags: ["Pilot offer", "Industrial design", "Procurement-ready"],
    reasons: [
      "Seven users are active across design and review roles.",
      "Shared workspace activity shows internal collaboration.",
      "Pricing page visits are paired with steady weekly usage.",
      "The company vertical matches Vizcom's enterprise positioning.",
    ],
    message:
      "Offer a short team pilot around one upcoming product review: shared workspace, reviewer access, cleaner exports, and a before/after readout on review speed.",
    crm: {
      status: "Product-qualified account",
      owner: "Mid-market sales rep",
      sequence: "Industrial design pilot",
      next: "Pilot offer",
    },
    timeline: [
      ["Group", "Seven users are grouped into one housewares company."],
      ["Measure", "The account shows collaboration and buying intent."],
      ["Compare", "Pattern resembles prior pilot-to-enterprise accounts."],
      ["Brief", "Agent frames a controlled team pilot."],
      ["Route", "Account goes to a mid-market sales rep."],
    ],
  },
  {
    id: "brightform-school",
    name: "BrightForm Design School",
    vertical: "Education",
    stage: "nurture",
    stageLabel: "Community program",
    score: 54,
    pipeline: 25000,
    users: 80,
    activeUsers: 41,
    proUsers: 0,
    sharedWorkspaces: 3,
    exports: 18,
    fusionExports: 1,
    pricingViews: 0,
    similarity: "High adoption, but not similar to enterprise upgrades",
    similarityIntro:
      "54 means adoption is real, but the pattern looks more like education/community usage than a near-term Enterprise sales opportunity.",
    scoreFactors: [
      {
        name: "Company spread",
        points: 16,
        max: 25,
        current: "80 people from one school domain",
        benchmark: "High count is discounted because most users are students.",
      },
      {
        name: "Repeat usage",
        points: 16,
        max: 20,
        current: "41 weekly active people",
        benchmark: "Repeat usage is strong, but not commercial by itself.",
      },
      {
        name: "Team collaboration",
        points: 6,
        max: 20,
        current: "3 shared workspaces",
        benchmark: "Few shared workspaces means limited organizational workflow.",
      },
      {
        name: "Workflow depth",
        points: 8,
        max: 15,
        current: "18 files exported, 1 Fusion export",
        benchmark: "Exports are modest for this many users.",
      },
      {
        name: "Buying intent",
        points: 0,
        max: 10,
        current: "No commercial page visits",
        benchmark: "No signal that a buyer is involved.",
      },
      {
        name: "Vertical fit",
        points: 8,
        max: 10,
        current: "Education program",
        benchmark: "Useful for community, less direct for Enterprise sales.",
      },
    ],
    pastCases: [
      {
        name: "Westlake Design Program",
        outcome: "Community program",
        path: "High student use led to faculty resources, not Enterprise sales.",
      },
      {
        name: "Metro Industrial Design",
        outcome: "No paid expansion",
        path: "Many student accounts churned after the course ended.",
      },
      {
        name: "North Arts Institute",
        outcome: "Long-term talent pipeline",
        path: "Graduates later brought Vizcom into employer teams.",
      },
    ],
    champion: "Faculty member sharing Vizcom with students",
    buyers: ["Program Director", "Design Faculty"],
    action:
      "Route to education/community, not enterprise sales. Offer faculty resources and student showcase prompts.",
    tags: ["Education", "Community", "No sales rep yet"],
    reasons: [
      "High user count is mostly student activity.",
      "No paid users or buying-intent signals are visible.",
      "Usage may build long-term affinity but does not resemble enterprise conversion.",
      "Community programming is a better fit than sales outreach.",
    ],
    message:
      "Treat this as community, not sales. Offer a faculty kit, student showcase prompt, and examples students can use in portfolios.",
    crm: {
      status: "Community lead",
      owner: "Community",
      sequence: "Education program",
      next: "Faculty kit",
    },
    timeline: [
      ["Group", "Users are grouped into an education domain."],
      ["Measure", "Adoption is high but commercial intent is low."],
      ["Compare", "Pattern does not match enterprise upgrades."],
      ["Brief", "Agent recommends community handling."],
      ["Route", "Account goes to education/community."],
    ],
  },
  {
    id: "northstar-apparel",
    name: "Northstar Apparel",
    vertical: "Apparel",
    stage: "expansion",
    stageLabel: "Existing customer, expansion signal",
    score: 79,
    pipeline: 110000,
    users: 19,
    activeUsers: 12,
    proUsers: 0,
    sharedWorkspaces: 9,
    exports: 64,
    fusionExports: 0,
    pricingViews: 1,
    similarity: "New team behavior inside an existing customer account",
    similarityIntro:
      "79 means this is less about new-logo conversion and more about expansion: a new team inside an existing customer is behaving like past seat-expansion accounts.",
    scoreFactors: [
      {
        name: "Company spread",
        points: 24,
        max: 25,
        current: "19 people in one customer account",
        benchmark: "Seat expansions often started with a new team cluster.",
      },
      {
        name: "Repeat usage",
        points: 17,
        max: 20,
        current: "12 weekly active people",
        benchmark: "Sustained active use supports expansion.",
      },
      {
        name: "Team collaboration",
        points: 18,
        max: 20,
        current: "9 shared workspaces",
        benchmark: "Collaboration is the strongest expansion signal here.",
      },
      {
        name: "Workflow depth",
        points: 12,
        max: 15,
        current: "64 files exported",
        benchmark: "High export volume suggests the tool is in review workflows.",
      },
      {
        name: "Buying intent",
        points: 2,
        max: 10,
        current: "1 pricing or Enterprise view",
        benchmark: "Less important because this is already a customer.",
      },
      {
        name: "Vertical fit",
        points: 6,
        max: 10,
        current: "Apparel team",
        benchmark: "Apparel is a relevant design vertical.",
      },
    ],
    pastCases: [
      {
        name: "Layerline Apparel",
        outcome: "Added 35 seats",
        path: "New design team adopted shared workspaces before customer success expanded seats.",
      },
      {
        name: "CanvasWorks",
        outcome: "Second workspace sold",
        path: "Existing customer added a color/material team after export usage rose.",
      },
      {
        name: "Fieldform Gear",
        outcome: "Expansion after QBR",
        path: "Customer success used usage evidence to add a rollout plan to the quarterly review.",
      },
    ],
    champion: "Design operations manager in a newly active apparel team",
    buyers: ["VP Apparel Design", "Design Operations", "Customer Success Owner"],
    action:
      "Send to customer success for expansion. New team activity suggests a seat expansion or second workspace opportunity.",
    tags: ["Customer success", "Seat expansion", "Apparel workflow"],
    reasons: [
      "Existing customer has a newly active team with 12 weekly active users.",
      "Nine shared workspaces indicate growing collaboration.",
      "Export volume is high, suggesting regular workflow use.",
      "The best motion is expansion, not new-logo sales.",
    ],
    message:
      "Bring this to the next customer check-in: a new apparel team is active, so ask whether they want rollout support, seat planning, or a separate workspace for color/material reviews.",
    crm: {
      status: "Expansion alert",
      owner: "Customer Success",
      sequence: "Seat expansion",
      next: "QBR add-on",
    },
    timeline: [
      ["Group", "New users appear inside an existing customer account."],
      ["Measure", "Team collaboration and exports are increasing."],
      ["Compare", "Signal matches past seat-expansion accounts."],
      ["Brief", "Agent prepares a customer-success expansion note."],
      ["Route", "Account goes to customer success."],
    ],
  },
];

const state = {
  filter: "all",
  search: "",
  selectedId: accounts[0].id,
};

const accountList = document.querySelector("#accountList");
const visibleCount = document.querySelector("#visibleCount");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-button");

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
    notation: "compact",
  }).format(value);

function scoreClass(score) {
  if (score >= 78) return "high";
  if (score >= 60) return "medium";
  return "low";
}

function stageClass(stage) {
  if (stage === "sales-ready") return "sales-ready";
  if (stage === "expansion") return "expansion";
  return "nurture";
}

function filteredAccounts() {
  return accounts
    .filter((account) => state.filter === "all" || account.stage === state.filter)
    .filter((account) => {
      const search = state.search.trim().toLowerCase();
      if (!search) return true;
      return [
        account.name,
        account.vertical,
        account.stageLabel,
        account.similarity,
        account.message,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search);
    })
    .sort((a, b) => b.score - a.score);
}

function renderSummary() {
  const salesReady = accounts.filter((account) => account.stage === "sales-ready").length;
  const pipeline = accounts.reduce((total, account) => total + account.pipeline, 0);
  document.querySelector("#summaryAccounts").textContent = accounts.length;
  document.querySelector("#summaryReady").textContent = salesReady;
  document.querySelector("#summaryPipeline").textContent = formatCurrency(pipeline);
}

function renderAccountList() {
  const visible = filteredAccounts();
  visibleCount.textContent = visible.length;

  if (!visible.length) {
    accountList.innerHTML = '<p class="empty-state">No accounts match this view.</p>';
    return;
  }

  if (!visible.some((account) => account.id === state.selectedId)) {
    state.selectedId = visible[0].id;
  }

  accountList.innerHTML = visible
    .map(
      (account) => `
        <button class="account-card ${account.id === state.selectedId ? "is-selected" : ""}" type="button" data-account-id="${account.id}">
          <span>
            <span class="account-name">${account.name}</span>
            <span class="account-meta">${account.vertical} | ${account.stageLabel}</span>
          </span>
          <span class="score-pill ${scoreClass(account.score)}">${account.score}</span>
        </button>
      `,
    )
    .join("");

  accountList.querySelectorAll(".account-card").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedId = button.dataset.accountId;
      render();
    });
  });
}

function metricMarkup(label, value, note) {
  return `
    <div class="metric">
      <span class="metric-label">${label}</span>
      <span class="metric-value">${value}</span>
      <span class="metric-note">${note}</span>
    </div>
  `;
}

function renderSimilarity(account) {
  document.querySelector("#similarityIntro").textContent = account.similarityIntro;

  document.querySelector("#similarityBreakdown").innerHTML = account.scoreFactors
    .map((factor) => {
      const width = Math.min(100, Math.round((factor.points / factor.max) * 100));
      return `
        <div class="breakdown-item">
          <div class="breakdown-name">
            <strong>${factor.name}</strong>
            <span>${factor.current}</span>
          </div>
          <div class="bar-track" aria-label="${factor.name}: ${factor.points} of ${factor.max}">
            <div class="bar-fill" style="width: ${width}%"></div>
          </div>
          <div class="breakdown-score">
            <strong>${factor.points}/${factor.max} pts</strong>
            <span>${factor.benchmark}</span>
          </div>
        </div>
      `;
    })
    .join("");

  document.querySelector("#pastCases").innerHTML = account.pastCases
    .map(
      (pastCase) => `
        <article class="past-case-card">
          <strong>${pastCase.name}</strong>
          <span>${pastCase.outcome}</span>
          <span>${pastCase.path}</span>
        </article>
      `,
    )
    .join("");
}

function renderDetail() {
  const account = accounts.find((item) => item.id === state.selectedId) || filteredAccounts()[0];
  if (!account) return;

  document.querySelector("#accountVertical").textContent = account.vertical;
  document.querySelector("#accountName").textContent = account.name;
  document.querySelector("#accountStage").innerHTML =
    `<span class="stage-pill ${stageClass(account.stage)}">${account.stageLabel}</span>`;
  document.querySelector("#accountScore").textContent = account.score;

  document.querySelector("#metricGrid").innerHTML = [
    metricMarkup("People at company", account.users, `${account.activeUsers} are active weekly`),
    metricMarkup("Paid individual seats", account.proUsers, "Employees already paying for Pro"),
    metricMarkup("Shared workspaces", account.sharedWorkspaces, "Coworkers working in the same projects"),
    metricMarkup("Files exported", account.exports, `${account.fusionExports} sent to Fusion`),
    metricMarkup("Buying intent", account.pricingViews, "Pricing, Enterprise, or security interest"),
    metricMarkup("Similarity to past wins", account.score + "/100", account.similarity),
  ].join("");

  renderSimilarity(account);

  document.querySelector("#reasonList").innerHTML = account.reasons
    .map((reason) => `<li>${reason}</li>`)
    .join("");

  document.querySelector("#recommendedAction").textContent = account.action;
  document.querySelector("#actionTags").innerHTML = account.tags
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  document.querySelector("#timeline").innerHTML = account.timeline
    .map(
      ([label, copy]) => `
        <div class="timeline-item">
          <strong>${label}</strong>
          <span>${copy}</span>
        </div>
      `,
    )
    .join("");

  document.querySelector("#champion").textContent = account.champion;
  document.querySelector("#buyers").innerHTML = account.buyers
    .map((buyer) => `<div class="buyer-item">${buyer}</div>`)
    .join("");
  document.querySelector("#messageAngle").textContent = account.message;
  document.querySelector("#crmUpdate").innerHTML = Object.entries(account.crm)
    .map(
      ([label, value]) => `
        <div class="crm-row">
          <span>${label}</span>
          <strong>${value}</strong>
        </div>
      `,
    )
    .join("");
}

function render() {
  renderSummary();
  renderAccountList();
  renderDetail();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    render();
  });
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  render();
});

render();
