let chartInstance = null;

const fennecImg = document.getElementById("fennecImg");
const fennecMessage = document.getElementById("fennecMessage");

function updateFennec(state) {
  if (state === "loading") {
    fennecImg.src = "fennec_work.gif";
    fennecMessage.textContent = "Analyse en cours... patience";
    fennecImg.style.transform = "rotate(10deg)";
  } else if (state === "done") {
    fennecImg.src = "fennec_happy.gif";
    fennecMessage.textContent = "Mission accomplie !";
    fennecImg.style.transform = "scale(1.1)";
  } else {
    fennecImg.src = "fennec_idle.gif";
    fennecMessage.textContent = "Je t’écoute... choisis ton fichier FASTA";
    fennecImg.style.transform = "none";
  }
}

document.getElementById("analyzeBtn").addEventListener("click", () => {
  const file = document.getElementById("fastaFile").files[0];
  const minLen = parseInt(document.getElementById("minLen").value);
  const maxLen = parseInt(document.getElementById("maxLen").value);

  if (!file) {
    alert("Veuillez sélectionner un fichier FASTA !");
    return;
  }

  updateFennec("loading");

  const reader = new FileReader();
  reader.onload = e => {
    const sequence = parseFasta(e.target.result);
    const results = findRestrictionSites(sequence, minLen, maxLen);
    displayResults(results);
    updateSummary(results, sequence.length);
    drawChart(results, sequence.length);
    updateFennec("done");
  };
  reader.readAsText(file);
});

document.getElementById("resetBtn").addEventListener("click", () => {
  document.querySelector("#resultTable tbody").innerHTML = "";
  document.getElementById("summary").textContent = "";
  if (chartInstance) chartInstance.destroy();
  updateFennec("idle");
});

function parseFasta(text) {
  const lines = text.trim().split(/\r?\n/);
  return lines.filter(l => !l.startsWith(">")).join("").toUpperCase();
}

function complement(base) {
  const map = {A: "T", T: "A", G: "C", C: "G"};
  return map[base] || base;
}

function reverseComplement(seq) {
  return seq.split("").reverse().map(complement).join("");
}

function isReversePalindrome(seq) {
  return seq === reverseComplement(seq);
}

function findRestrictionSites(seq, minLen, maxLen) {
  const results = [];
  for (let i = 0; i < seq.length; i++) {
    for (let l = minLen; l <= maxLen; l++) {
      const frag = seq.slice(i, i + l);
      if (frag.length === l && isReversePalindrome(frag)) {
        results.push({pos: i + 1, len: l, seq: frag});
      }
    }
  }
  return results;
}

function displayResults(results) {
  const tbody = document.querySelector("#resultTable tbody");
  tbody.innerHTML = "";
  results.forEach(r => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${r.pos}</td><td>${r.len}</td><td>${r.seq}</td>`;
    tbody.appendChild(tr);
  });
}

function updateSummary(results, seqLength) {
  const summary = document.getElementById("summary");
  summary.textContent = `Séquence : ${seqLength} bases — ${results.length} sites de restriction détectés`;
}

function drawChart(results, seqLength) {
  const ctx = document.getElementById("chartCanvas").getContext("2d");
  const positions = results.map(r => r.pos);
  const lengths = results.map(r => r.len);

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: positions,
      datasets: [{
        label: "Longueur du site",
        data: lengths,
        backgroundColor: "#4a90e2"
      }]
    },
    options: {
      scales: {
        x: { title: { display: true, text: "Position dans la séquence" }},
        y: { title: { display: true, text: "Longueur" }}
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

// Filtrage dynamique
document.getElementById("filterInput").addEventListener("input", e => {
  const filter = e.target.value.toUpperCase();
  const rows = document.querySelectorAll("#resultTable tbody tr");
  rows.forEach(row => {
    const seq = row.cells[2].textContent;
    row.style.display = seq.includes(filter) ? "" : "none";
  });
});

// Tri de colonnes
document.querySelectorAll("#resultTable th").forEach(th => {
  th.addEventListener("click", () => {
    const rows = Array.from(document.querySelectorAll("#resultTable tbody tr"));
    const index = Array.from(th.parentNode.children).indexOf(th);
    const sorted = rows.sort((a, b) =>
      a.cells[index].textContent.localeCompare(b.cells[index].textContent, "fr", {numeric: true})
    );
    const tbody = document.querySelector("#resultTable tbody");
    tbody.innerHTML = "";
    sorted.forEach(row => tbody.appendChild(row));
  });
});

// Export CSV
document.getElementById("downloadBtn").addEventListener("click", () => {
  const rows = document.querySelectorAll("#resultTable tbody tr");
  let csv = "Position,Longueur,Séquence\n";
  rows.forEach(row => {
    if (row.style.display !== "none") {
      const cells = [...row.cells].map(td => td.textContent);
      csv += cells.join(",") + "\n";
    }
  });
  const blob = new Blob([csv], {type: "text/csv"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "sites_restriction.csv";
  a.click();
  URL.revokeObjectURL(url);
});

// Thème sombre / clair
document.getElementById("themeToggle").addEventListener("click", () => {
  const body = document.body;
  if (body.getAttribute("data-theme") === "dark") {
    body.removeAttribute("data-theme");
    document.getElementById("themeToggle").textContent = "🌙 Mode sombre";
  } else {
    body.setAttribute("data-theme", "dark");
    document.getElementById("themeToggle").textContent = "☀️ Mode clair";
  }
});

