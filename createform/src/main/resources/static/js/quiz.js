const API_BASE = "/api/quiz";
let hasSubmitted = false;

const questions = [
  { level: "easy", topic: "Basic Formula (+)", q: "She ______ English for three years.", opts: ["have been studying", "has been studying", "has studying", "is been studying"], ans: 1, fb: "Use 'has been + V-ing' with He/She/It." },
  { level: "easy", topic: "Basic Formula (+)", q: "They ______ football all afternoon.", opts: ["has been playing", "have playing", "have been playing", "are been playing"], ans: 2, fb: "Use 'have been + V-ing' with I/You/We/They." },
  { level: "easy", topic: "Basic Formula (+)", q: "It ______ since early this morning.", opts: ["has been raining", "have been raining", "has raining", "rained"], ans: 0, fb: "'It' takes 'has been + V-ing'." },
  { level: "easy", topic: "Negative Form (−)", q: "We ______ waiting long.", opts: ["hasn't been", "haven't being", "haven't been", "don't have been"], ans: 2, fb: "Negative form: S + haven't/hasn't + been + V-ing." },
  { level: "easy", topic: "Negative Form (−)", q: "He ______ sleeping well lately.", opts: ["haven't been", "hasn't been", "isn't been", "hasn't being"], ans: 1, fb: "'He' takes 'hasn't been'." },
  { level: "easy", topic: "Question Form (?)", q: "______ you been working hard today?", opts: ["Has", "Are", "Do", "Have"], ans: 3, fb: "Question form: Have/Has + S + been + V-ing?" },
  { level: "easy", topic: "Short Answers", q: "\"Has she been studying?\" — \"Yes, ______.\"", opts: ["she is", "she has", "she have", "she has been doing"], ans: 1, fb: "Short answer: Yes, she has. / No, she hasn't." },
  { level: "easy", topic: "For vs. Since", q: "I have been living in Svay Rieng ______ 2022.", opts: ["for", "since", "from", "in"], ans: 1, fb: "Use 'since' + a starting point in time (2022)." },
  { level: "easy", topic: "For vs. Since", q: "He has been working at this company ______ five years.", opts: ["for", "since", "during", "ago"], ans: 0, fb: "Use 'for' + a period/length of time (five years)." },
  { level: "easy", topic: "For vs. Since", q: "They have been waiting at the bus stop ______ 30 minutes.", opts: ["since", "at", "for", "from"], ans: 2, fb: "Use 'for' + duration (30 minutes)." },

  { level: "medium", topic: "Wh-Questions", q: "______ have you been studying English?", opts: ["How many", "How much", "How long", "What time"], ans: 2, fb: "Present Perfect Continuous focuses on duration ('How long...?')." },
  { level: "medium", topic: "Wh-Questions", q: "What ______ doing all morning?", opts: ["have been they", "have they been", "they have been", "are they been"], ans: 1, fb: "Wh-question order: Wh- + have/has + S + been + V-ing?" },
  { level: "medium", topic: "Contractions", q: "In \"She's been working all day,\" what does \"'s\" stand for?", opts: ["is", "has", "was", "does"], ans: 1, fb: "In 'She's been', \"'s\" means 'has', not 'is'." },
  { level: "medium", topic: "Verb-ing Spelling", q: "Which is the correct -ing form of \"make\"?", opts: ["makeing", "making", "makking", "macking"], ans: 1, fb: "Drop silent -e before adding -ing (make → making)." },
  { level: "medium", topic: "Verb-ing Spelling", q: "Which is the correct -ing form of \"swim\"?", opts: ["swiming", "swimmimg", "swimming", "swyming"], ans: 2, fb: "Double the final consonant for short CVC verbs (swim → swimming)." },
  { level: "medium", topic: "Verb-ing Spelling", q: "Which is the correct -ing form of \"lie\"?", opts: ["lieing", "liing", "lying", "lyeing"], ans: 2, fb: "Change -ie to -y + -ing (lie → lying)." },
  { level: "medium", topic: "Stress Spelling Rule", q: "Which pair is spelled CORRECTLY?", opts: ["begining / visiting", "beginning / visiting", "beginning / visitting", "playing / fixxing"], ans: 1, fb: "Double the consonant only if the last syllable is stressed: begin → beginning, visit → visiting." },
  { level: "medium", topic: "Use 2: Present Evidence", q: "Look! The ground is wet. It ______.", opts: ["rains", "is rain", "has been raining", "have been raining"], ans: 2, fb: "Use 2 (Present Evidence): action just stopped with visible result now." },
  { level: "medium", topic: "Use 3: Lately / Recently", q: "I ______ to the gym a lot lately.", opts: ["have been going", "went", "am go", "has been going"], ans: 0, fb: "Use 3 (Lately / recently): repeated action over a recent period." },
  { level: "medium", topic: "Use 4: Temporary Situation", q: "She ______ with her friends this week while her house is being repaired.", opts: ["stays", "have been staying", "has been staying", "stayed"], ans: 2, fb: "Use 4 (Temporary situation): true for now, not permanent." },

  { level: "hard", topic: "Simple vs. Continuous", q: "I ______ three books this month. (Focus on quantity/result)", opts: ["have read", "have been reading", "am reading", "has read"], ans: 0, fb: "Present Perfect Simple focuses on result or quantity (How many?)." },
  { level: "hard", topic: "Simple vs. Continuous", q: "She ______ emails all morning, and she still has more to write.", opts: ["has written", "has been writing", "wrote", "writes"], ans: 1, fb: "Present Perfect Continuous focuses on the ongoing activity itself." },
  { level: "hard", topic: "Simple vs. Continuous", q: "They ______ their homework. It is completely done!", opts: ["have been finishing", "have finished", "are finishing", "has finished"], ans: 1, fb: "Use Present Perfect Simple for a completed action." },
  { level: "hard", topic: "Result vs. Activity", q: "He is out of breath because he ______.", opts: ["runs", "has run five times", "has been running", "is run"], ans: 2, fb: "Present evidence ('out of breath') points to a recently stopped continuous activity." },
  { level: "hard", topic: "PC vs. PPC", q: "A: \"How long ______ English?\" — B: \"For two years.\"", opts: ["are you learning", "do you learn", "have you been learning", "were you learning"], ans: 2, fb: "Use Present Perfect Continuous (not Present Continuous) in 'How long...?' questions." },
  { level: "hard", topic: "PC vs. PPC", q: "Please be quiet right now—I ______ for my exam.", opts: ["am studying", "have been studying", "have studied", "study"], ans: 0, fb: "Use Present Continuous for an action happening right now at this moment." },
  { level: "hard", topic: "Stative Verbs", q: "We ______ each other since we were children.", opts: ["have been knowing", "have known", "are knowing", "knowed"], ans: 1, fb: "'Know' is a stative verb and is not used in -ing form." },
  { level: "hard", topic: "Stative Verbs", q: "She ______ this car for five years.", opts: ["has been owning", "is owning", "has owned", "have owned"], ans: 2, fb: "'Own' is a stative verb → use Present Perfect Simple ('has owned')." },
  { level: "hard", topic: "Error Correction", q: "Which sentence is grammatically CORRECT?", opts: ["I have working here since 2022.", "She have been working here for two years.", "He has been working here since three years.", "He has been working here for three years."], ans: 3, fb: "Use 'for' + length of time, do not drop 'been', and match subject with have/has." },
  { level: "hard", topic: "Error Correction", q: "Which sentence is grammatically CORRECT?", opts: ["I have been study English for two hours.", "They haven't been waiting for a long time.", "How long are you living in Svay Rieng?", "I have been liking this song since last week."], ans: 1, fb: "Always use V-ing after 'been', use PPC with 'How long', and avoid -ing with stative verbs ('like')." }
];

const form = document.getElementById("quizForm");
let currentFilter = "all";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderQuiz() {
  form.innerHTML = questions.map((item, idx) => `
    <div class="card" id="card-${idx}" data-level="${item.level}">
      <div class="card-meta">
        <span class="level-pill ${item.level}">${item.level}</span>
        <span class="topic-text">${item.topic}</span>
      </div>
      <p class="q-title">${idx + 1}. ${item.q}</p>
      <div class="options">
        ${item.opts.map((opt, oIdx) => `
          <label class="opt" id="opt-${idx}-${oIdx}">
            <input type="radio" name="q${idx}" value="${oIdx}" onchange="updateProgress()" />
            <span>${String.fromCharCode(65 + oIdx)}. ${opt}</span>
          </label>
        `).join("")}
      </div>
      <div class="feedback" id="fb-${idx}"></div>
    </div>
  `).join("");
  applyFilter(currentFilter);
  updateProgress();
}

function updateProgress() {
  const answered = form.querySelectorAll('input[type="radio"]:checked').length;
  const pct = (answered / questions.length) * 100;
  document.getElementById("progressFill").style.width = pct + "%";
  document.getElementById("progressLabel").textContent = `${answered} / ${questions.length} answered`;
}

function applyFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll(".tab").forEach(t => {
    t.classList.toggle("active", t.dataset.filter === filter);
  });
  document.querySelectorAll(".card").forEach(c => {
    c.classList.toggle("hidden", filter !== "all" && c.dataset.level !== filter);
  });
}

document.getElementById("tabs").addEventListener("click", (e) => {
  if (e.target.classList.contains("tab")) {
    applyFilter(e.target.dataset.filter);
  }
});

async function saveSubmissionToBackend(payload) {
  const syncEl = document.getElementById("syncStatus");
  try {
    const response = await fetch(`${API_BASE}/submissions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    if (syncEl) {
      syncEl.className = "sync-status sync-ok";
      syncEl.textContent = "✔ Saved to database.";
    }
  } catch (err) {
    hasSubmitted = false;
    const submitBtn = document.getElementById("submitBtn");
    if (submitBtn) submitBtn.disabled = false;
    console.warn("Failed to save submission:", err);
    if (syncEl) {
      syncEl.className = "sync-status sync-err";
      syncEl.textContent = "⚠ Could not connect to Spring Boot server.";
    }
  }
}

function checkAnswers() {
  if (hasSubmitted) return;
  hasSubmitted = true;

  const submitBtn = document.getElementById("submitBtn");
  if (submitBtn) submitBtn.disabled = true;

  let total = 0;
  const scores = { easy: 0, medium: 0, hard: 0 };

  questions.forEach((item, idx) => {
    const selected = document.querySelector(`input[name="q${idx}"]:checked`);
    const fb = document.getElementById(`fb-${idx}`);

    item.opts.forEach((_, oIdx) => {
      document.getElementById(`opt-${idx}-${oIdx}`).classList.remove("correct", "wrong");
    });

    document.getElementById(`opt-${idx}-${item.ans}`).classList.add("correct");

    if (selected && Number(selected.value) === item.ans) {
      total++;
      scores[item.level]++;
      fb.className = "feedback show ok";
      fb.textContent = "✔ Correct! " + item.fb;
    } else {
      if (selected) {
        document.getElementById(`opt-${idx}-${selected.value}`).classList.add("wrong");
      }
      fb.className = "feedback show err";
      fb.textContent = (selected ? "✘ Incorrect. " : "⚠ Not answered. ") + item.fb;
    }
  });

  const name = document.getElementById("studentName").value.trim();
  const group = document.getElementById("studentGroup").value.trim();
  const studentLine = [name, group].filter(Boolean).map(escapeHtml).join(" • ");

  const msg = total >= 27 ? "Excellent! You mastered Present Perfect Continuous."
            : total >= 21 ? "Good job! Review the highlighted explanations."
            : "Keep practicing! Review Part 1 of the slides and try again.";

  const res = document.getElementById("result");
  res.innerHTML = `
    <div class="result-top">
      ${studentLine ? `<div class="result-student">${studentLine}</div>` : ""}
      <h2 class="result-score">${total} / ${questions.length}</h2>
      <p class="result-msg">${msg}</p>
      <div class="sync-status" id="syncStatus">Saving result...</div>
    </div>
    <div class="breakdown">
      <div class="stat easy"><div class="label">Easy</div><div class="val">${scores.easy} / 10</div></div>
      <div class="stat medium"><div class="label">Medium</div><div class="val">${scores.medium} / 10</div></div>
      <div class="stat hard"><div class="label">Hard</div><div class="val">${scores.hard} / 10</div></div>
    </div>
  `;
  res.style.display = "block";
  applyFilter("all");
  window.scrollTo({ top: 0, behavior: "smooth" });

  saveSubmissionToBackend({
    fullName: name || "Anonymous",
    groupName: group || "",
    totalScore: total,
    totalQuestions: questions.length,
    easyScore: scores.easy,
    mediumScore: scores.medium,
    hardScore: scores.hard
  });
}

function resetQuiz() {
  hasSubmitted = false;
  const submitBtn = document.getElementById("submitBtn");
  if (submitBtn) submitBtn.disabled = false;
  document.getElementById("result").style.display = "none";
  renderQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

renderQuiz();