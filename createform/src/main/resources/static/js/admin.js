const API_BASE = "/api/quiz";
let submissionsData = [];

async function loadSubmissions() {
  const note = document.getElementById("statusNote");
  note.textContent = "Loading submissions...";
  try {
    const res = await fetch(`${API_BASE}/submissions`); if (!res.ok) throw new Error(`HTTP ${res.status}`);
    submissionsData = await res.json();
    updateStats(submissionsData);
    renderTable();
    note.textContent = `Updated just now (${submissionsData.length} records)`;
  } catch (err) {
    console.error(err);
    note.textContent = "⚠ Cannot connect to Spring Boot server";
  }
}

function updateStats(rows) {
  const totalEl = document.getElementById("statTotal");
  const avgEl = document.getElementById("statAvg");
  const maxEl = document.getElementById("statMax");

  if (!rows.length) {
    totalEl.textContent = "0";
    avgEl.textContent = "0.0 / 30";
    maxEl.textContent = "0 / 30";
    return;
  }

  const maxQ = rows[0].totalQuestions || 30;
  const sum = rows.reduce((acc, r) => acc + (r.totalScore || 0), 0);
  const maxScore = Math.max(...rows.map(r => r.totalScore || 0));

  totalEl.textContent = String(rows.length);
  avgEl.textContent = `${(sum / rows.length).toFixed(1)} /${maxQ}`;
  maxEl.textContent = `${maxScore} /${maxQ}`;
}

function formatDate(isoStr) {
  if (!isoStr) return "-";
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return isoStr;
  return d.toLocaleString();
}

function renderTable() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const tbody = document.getElementById("submissionsBody");
  const empty = document.getElementById("emptyState");

  const filtered = submissionsData.filter(item => {
    const name = (item.fullName || "").toLowerCase();
    const grp = (item.groupName || "").toLowerCase();
    return !query || name.includes(query) || grp.includes(query);
  });

  if (!filtered.length) {
    tbody.innerHTML = "";
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";
  tbody.innerHTML = filtered.map((item, idx) => {
    const maxQ = item.totalQuestions || 30;
    const isHigh = item.totalScore >= Math.ceil(maxQ * 0.9);
    return `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${escapeHtml(item.fullName || "Anonymous")}</strong></td>
        <td>${escapeHtml(item.groupName || "-")}</td>
        <td><span class="score-pill ${isHigh ? "high" : ""}">${item.totalScore} /${maxQ}</span></td>
        <td>${item.easyScore ?? 0} / 10</td>
        <td>${item.mediumScore ?? 0} / 10</td>
        <td>${item.hardScore ?? 0} / 10</td>
        <td>${escapeHtml(formatDate(item.submittedAt))}</td>
        <td>
          <button type="button" class="btn btn-del" onclick="deleteSubmission(${Number(item.id)})">Delete</button>
        </td>
      </tr>
    `;
  }).join("");
}

async function deleteSubmission(id) {
  if (!id) return;
  if (!confirm("Are you sure you want to delete this submission?")) return;
  try {
    const res = await fetch(`${API_BASE}/submissions/${id}`, { method: "DELETE" }); if (!res.ok) throw new Error(`HTTP ${res.status}`);
    submissionsData = submissionsData.filter(item => item.id !== id);
    updateStats(submissionsData);
    renderTable();
  } catch (err) {
    alert("Failed to delete record.");
    console.error(err);
  }
}

function csvSafeCell(value) {
  const str = String(value ?? "");
  const sanitized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str; return `"${sanitized.replace(/"/g, '""')}"`;
}

function exportCSV() {
  if (!submissionsData.length) {
    alert("No data to export.");
    return;
  }
  const headers = ["ID", "Full Name", "Group", "Total Score", "Total Questions", "Easy", "Medium", "Hard", "Submitted At"];
  const lines = [
    headers.join(","),
    ...submissionsData.map(r => [
      r.id ?? "",
      csvSafeCell(r.fullName),
      csvSafeCell(r.groupName),
      r.totalScore ?? 0,
      r.totalQuestions ?? 30,
      r.easyScore ?? 0,
      r.mediumScore ?? 0,
      r.hardScore ?? 0,
      csvSafeCell(r.submittedAt)
    ].join(","))
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "quiz_submissions.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

loadSubmissions();