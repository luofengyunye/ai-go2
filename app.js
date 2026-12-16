"use strict";

const header = document.querySelector("[data-header]");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (!visible.length) return;

    navLinks.forEach((link) => {
      link.classList.toggle(
        "is-active",
        link.getAttribute("href") === `#${visible[0].target.id}`
      );
    });
  },
  { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.5] }
);

sections.forEach((section) => observer.observe(section));

const candidates = [...document.querySelectorAll("[data-candidate]")];
const candidateRows = [...document.querySelectorAll("[data-candidate-row]")];
const liveWin = document.querySelector("[data-live-win]");
const liveVisits = document.querySelector("[data-live-visits]");
const selectedLetter = document.querySelector("[data-selected-letter]");
const selectedTitle = document.querySelector("[data-selected-title]");
const selectedNote = document.querySelector("[data-selected-note]");
const variationStones = document.querySelector("[data-variation-stones]");
const variationPath = document.querySelector("[data-variation-path]");
const variationList = document.querySelector("[data-variation-list]");
const benefitText = document.querySelector("[data-benefit]");
const riskText = document.querySelector("[data-risk]");

const candidateData = {
  A: {
    probability: 42,
    win: "54.2%",
    visits: "12,800",
    title: "跳 · 扩张右上",
    note: "全局影响力较高，搜索访问也最集中。",
    benefit: "外势与联络兼顾，后续可向中央扩张。",
    risk: "右侧留有空当，白棋可能借靠压缩效率。",
    sequence: [
      { color: "black", x: 5, y: 4, term: "跳", label: "扩张右上" },
      { color: "white", x: 6, y: 3, term: "长", label: "贴长施压" },
      { color: "black", x: 4, y: 4, term: "长", label: "转身联络" },
      { color: "white", x: 5, y: 3, term: "压", label: "上边封锁" },
    ],
  },
  B: {
    probability: 28,
    win: "52.7%",
    visits: "9,640",
    title: "飞 · 稳健补强",
    note: "局部更扎实，但中央潜力略低。",
    benefit: "落点紧凑，连接稳定，失误空间更小。",
    risk: "方向偏重局部，中央发展速度不如 A。",
    sequence: [
      { color: "black", x: 6, y: 4, term: "飞", label: "近身补强" },
      { color: "white", x: 7, y: 4, term: "长", label: "右侧拦逼" },
      { color: "black", x: 6, y: 3, term: "顶", label: "抢占上边" },
      { color: "white", x: 5, y: 5, term: "扳", label: "中央扳头" },
    ],
  },
  C: {
    probability: 18,
    win: "51.3%",
    visits: "7,210",
    title: "尖 · 争夺左边",
    note: "价值尚可，需要更深的后续变化验证。",
    benefit: "主动争夺左边，棋局更容易进入复杂战斗。",
    risk: "右边一子稍显孤单，后续可能需要补棋。",
    sequence: [
      { color: "black", x: 4, y: 6, term: "尖", label: "左边出头" },
      { color: "white", x: 3, y: 6, term: "靠", label: "贴边封锁" },
      { color: "black", x: 4, y: 7, term: "虎", label: "转身整形" },
      { color: "white", x: 2, y: 6, term: "拆一", label: "扩大左边" },
    ],
  },
  D: {
    probability: 9,
    win: "49.8%",
    visits: "4,890",
    title: "点 · 低位试探",
    note: "先验概率较低，搜索投入也因此减少。",
    benefit: "低重心试探角部，保留转身处理的空间。",
    risk: "胜率与访问量都偏低，白棋可主动夹击。",
    sequence: [
      { color: "black", x: 6, y: 7, term: "点", label: "低位试探" },
      { color: "white", x: 5, y: 7, term: "扳", label: "夹击角部" },
      { color: "black", x: 6, y: 8, term: "长", label: "寻求渡过" },
      { color: "white", x: 7, y: 7, term: "封", label: "封锁外势" },
    ],
  },
};

function boardPoint(x, y) {
  const inset = 9.3;
  const span = 81.4;
  return {
    x: inset + (x - 1) * (span / 8),
    y: inset + (y - 1) * (span / 8),
  };
}

function renderVariation(sequence) {
  variationPath.setAttribute(
    "points",
    sequence
      .map((move) => {
        const point = boardPoint(move.x, move.y);
        return `${point.x},${point.y}`;
      })
      .join(" ")
  );

  variationStones.replaceChildren(
    ...sequence.slice(1).map((move, index) => {
      const stone = document.createElement("span");
      stone.className = `variation-stone ${move.color}`;
      stone.style.setProperty("--x", move.x);
      stone.style.setProperty("--y", move.y);

      const number = document.createElement("b");
      number.textContent = String(index + 2);
      stone.append(number);
      return stone;
    })
  );

  variationList.replaceChildren(
    ...sequence.map((move, index) => {
      const item = document.createElement("li");
      const marker = document.createElement("i");
      marker.className = move.color;
      marker.textContent = String(index + 1);

      const copy = document.createElement("span");
      const label = document.createElement("b");
      const note = document.createElement("small");
      label.textContent = move.term;
      note.textContent = `${move.color === "black" ? "黑棋" : "白棋"} · ${move.label}`;
      copy.append(label, note);
      item.append(marker, copy);
      return item;
    })
  );
}

function activateCandidate(value, isInteractive = true) {
  const data = candidateData[value];
  if (!data) return;

  candidates.forEach((candidate) => {
    const selected = candidate.dataset.candidate === value;
    candidate.classList.toggle("is-active", selected);
    candidate.setAttribute("aria-pressed", String(selected));
  });

  candidateRows.forEach((row) => {
    const selected = row.dataset.candidateRow === value;
    const rowData = candidateData[row.dataset.candidateRow];
    row.classList.toggle("is-active", selected);
    row.setAttribute("aria-pressed", String(selected));
    row.querySelector(".choice-prob").textContent = `${rowData.probability}%`;
  });

  liveWin.textContent = data.win;
  liveVisits.textContent = data.visits;
  selectedLetter.textContent = value;
  selectedTitle.textContent = data.title;
  selectedNote.textContent = data.note;
  benefitText.textContent = data.benefit;
  riskText.textContent = data.risk;
  renderVariation(data.sequence);

  if (
    isInteractive &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    document.querySelector(".analysis-console").animate(
      [
        { opacity: 0.93 },
        { opacity: 1 },
      ],
      { duration: 180, easing: "ease-out" }
    );
  }
}

candidates.forEach((candidate) => {
  candidate.addEventListener("click", () => {
    activateCandidate(candidate.dataset.candidate);
  });
});

candidateRows.forEach((row) => {
  row.addEventListener("click", () => {
    activateCandidate(row.dataset.candidateRow);
  });
});

activateCandidate("A", false);

const caseBoard = document.querySelector("[data-case-board]");
const caseTabs = [...document.querySelectorAll("[data-case-tab]")];
const caseKicker = document.querySelector("[data-case-kicker]");
const caseTitle = document.querySelector("[data-case-title]");
const caseBody = document.querySelector("[data-case-body]");
const caseTerm = document.querySelector("[data-case-term]");

const caseStages = {
  pattern: {
    kicker: "01 / HUMAN INTUITION",
    title: "它看起来不像好棋",
    body:
      "AlphaGo 在第五线落下一手肩冲，偏离了局部效率的常见判断。现场棋手最初把它视为疑问手，因为它不符合人类从大量棋谱中形成的直觉。",
    term: "<strong>肩冲</strong>：在对方棋子侧前方落子，施加压力并限制其展开。",
  },
  search: {
    kicker: "02 / SEARCH RE-EVALUATION",
    title: "低先验，不等于低价值",
    body:
      "从人类棋谱学得的策略网络，对这手棋的初始概率很低，但搜索并没有立即排除它。MCTS 继续展开变化，并根据更靠后的局面重新评价这一选择。",
    term: "<strong>先验</strong>：搜索开始前，模型对候选落点给出的初始判断。",
  },
  impact: {
    kicker: "03 / GLOBAL INFLUENCE",
    title: "它改变的是全局评价",
    body:
      "这手棋不以局部实利为目标，而是通过高位肩冲塑造全局外势、争取中央主动。AlphaGo 最终赢得第二局，这手棋也成为 AI 提出新思路的代表性案例。",
    term: "<strong>外势</strong>：棋子朝向外侧形成的影响力，价值可能在后续战斗中兑现。",
  },
};

function activateCaseStage(value) {
  const stage = caseStages[value];
  if (!stage) return;

  caseBoard.dataset.stage = value;
  caseTabs.forEach((tab) => {
    const selected = tab.dataset.caseTab === value;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });

  caseKicker.textContent = stage.kicker;
  caseTitle.textContent = stage.title;
  caseBody.textContent = stage.body;
  caseTerm.innerHTML = `<span>术语</span><p>${stage.term}</p>`;
}

caseTabs.forEach((tab) => {
  tab.addEventListener("click", () => activateCaseStage(tab.dataset.caseTab));
});

activateCaseStage("pattern");

const mctsPaths = [
  ["root", "A", "A1"],
  ["root", "A", "A1"],
  ["root", "B", "B1"],
  ["root", "A", "A1"],
  ["root", "A", "A2"],
  ["root", "B", "B1"],
  ["root", "C"],
  ["root", "A", "A1"],
];
const mctsNodes = [...document.querySelectorAll("[data-mcts-node]")];
const mctsNext = document.querySelector("[data-mcts-next]");
const mctsReset = document.querySelector("[data-mcts-reset]");
const mctsStep = document.querySelector("[data-mcts-step]");
const mctsStatus = document.querySelector("[data-mcts-status]");
let mctsIndex = 0;

function resetMcts() {
  mctsIndex = 0;
  mctsStep.textContent = "0";
  mctsNext.disabled = false;
  mctsNext.textContent = "继续模拟";
  mctsStatus.textContent = "点击“继续模拟”，观察计算预算如何流向 A1。";
  mctsNodes.forEach((node) => node.classList.remove("is-path"));
  document.querySelectorAll("[data-mcts-count]").forEach((count) => {
    count.textContent = "0";
  });
}

function runMctsStep() {
  if (mctsIndex >= mctsPaths.length) return;

  const path = mctsPaths[mctsIndex];
  mctsNodes.forEach((node) => node.classList.remove("is-path"));
  path.forEach((key) => {
    document.querySelector(`[data-mcts-node="${key}"]`).classList.add("is-path");
    if (key === "root") return;
    const count = document.querySelector(`[data-mcts-count="${key}"]`);
    count.textContent = String(Number(count.textContent) + 1);
  });

  mctsIndex += 1;
  mctsStep.textContent = String(mctsIndex);
  const rootCount = document.querySelector('[data-mcts-count="root"]');
  rootCount.textContent = String(mctsIndex);
  mctsStatus.textContent = `第 ${mctsIndex} 次模拟：${path.slice(1).join(" → ")}，回传后访问次数 +1。`;

  if (mctsIndex === mctsPaths.length) {
    mctsNext.disabled = true;
    mctsNext.textContent = "模拟完成";
    mctsStatus.textContent = "8 次模拟后，A1 的访问次数最高：搜索把更多预算集中到了这条分支。";
  }
}

mctsNext.addEventListener("click", runMctsStep);
mctsReset.addEventListener("click", resetMcts);
resetMcts();

const tabs = [...document.querySelectorAll(".explainer-tab")];
const panels = [...document.querySelectorAll(".explainer-panel")];

function activateTab(tab) {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-selected", String(selected));
    item.setAttribute("tabindex", selected ? "0" : "-1");
  });

  panels.forEach((panel) => {
    const selected = panel.id === tab.getAttribute("aria-controls");
    panel.hidden = !selected;
    panel.classList.toggle("is-active", selected);
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    activateTab(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
});

tabs.forEach((tab, index) => {
  tab.setAttribute("tabindex", index === 0 ? "0" : "-1");
});

const revealTargets = [
  ...document.querySelectorAll(
    ".thesis-copy, .case-shell, .logic-layout, .explainer, .comparison-table-wrap, .reflection-grid, .open-questions, .source-list"
  ),
];

revealTargets.forEach((element) => element.classList.add("scroll-reveal"));

const revealObserver = new IntersectionObserver(
  (entries, revealObserverInstance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      revealObserverInstance.unobserve(entry.target);
    });
  },
  { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
);

revealTargets.forEach((element) => revealObserver.observe(element));
