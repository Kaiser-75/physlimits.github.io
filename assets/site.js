const pendingLink = document.querySelector('nav a[href="#"]')
if (pendingLink) {
  pendingLink.title = "arXiv link coming soon"
  pendingLink.setAttribute("aria-disabled", "true")
  pendingLink.addEventListener("click", event => event.preventDefault())
}

const clips = {
  overview: document.querySelector("#description").textContent,
  "01_order": "The simulator makes both agents wait two seconds between removals. Neon keeps the same order and the ball gets stuck. Sol removes block 2 first and the ball falls.",
  "07_motor": "At half power, the green arm falls short of the blue target. Astra starts the second motor one step later and the arm reaches it.",
  "04_launch": "The simulator rounds each tool position to the nearest grid point. Astra moves the tool and both balls miss. The original placement still sends a ball into the green goal.",
  "02_bar": "With a smaller red ball, Sol’s placement tips the bar away from the wall. Astra drops the ball on the other side and the bar touches the wall.",
  "05_feedback": "With the replay result hidden, Astra chooses cell 36 and misses. After learning that the earlier plan failed, Astra moves the ball one cell to the left and solves the puzzle."
}

const studies = {
  "Revision": {
    "text": "The five agents recorded 1,389 wins across 4,435 original attempts. Some puzzles have several limits, giving 3,413 chances to revise a winning plan.",
    "title": "Figure 4. Keeping a win was easier than finding a new one.",
    "caption": "Every agent kept at least 97% of the plans that still worked. Repair ranged from 7.0% for Luna to 33.7% for Helium. The last row combines counts across agents.",
    "alt": "Retention and repair rates for five agents. Together they kept 2,894 of 2,927 wins and repaired 127 of 486 failures.",
    "width": 2020,
    "height": 1140
  },
  "Feedback": {
    "text": "Four agents tried the same 442 failed plans with and without the replay outcome. We told them only whether the plan won, missed or was invalid. We gave no instructions about how to fix it.",
    "title": "Figure 5. What changes when agents see the outcome?",
    "caption": "Feedback increased the number of repairs from 131 to 186. In Virtual Tools, repairs rose from 6 to 16 out of 24. The left bars show changes in action. The right bars show successful repairs.",
    "alt": "Across five simulators, showing the replay outcome increased both action changes and repairs.",
    "width": 2020,
    "height": 1140
  },
  "Taxonomy": {
    "text": "In 211 cases the revised action repeated a failed move. In 190 of those cases the agent had edited its commands, but the controller still executed the same action.",
    "title": "Figure 6. Four ways a revision can fail.",
    "caption": "From left to right, the agent repeats a failed move, tries a different move that misses, proposes an invalid placement and changes a working plan into a losing one. Blue marks replay and orange marks revision.",
    "alt": "Four examples of failed revisions involving timing, ball position, grid rounding and a lost win.",
    "width": 2020,
    "height": 561
  },
  "Coverage": {
    "text": "For 852 plans we could compare all three limits on the same puzzles. The strictest limit disrupted 186 of these plans, compared with 43 under the mildest limit.",
    "title": "Figure 7. Stricter limits and incomplete answers.",
    "caption": "The left panel compares replay failures on the same plans. The right panel shows how missing answers affect Neon’s possible scores. The endpoints count every unknown outcome as a loss or as a win.",
    "alt": "Replay failures increase from 5.0% to 21.8%. Neon’s joint success could lie anywhere between 32.7% and 65.9%.",
    "width": 2020,
    "height": 561
  }
}

function choose(group, onSelect) {
  const buttons = group.querySelectorAll("button")
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const option of buttons) option.setAttribute("aria-pressed", option === button)
      onSelect(button)
    })
  }
}

const video = document.querySelector("video")
const mobile = window.matchMedia("(max-width: 620px)")

function showClip(name, play) {
  const portrait = name === "overview" && mobile.matches
  const path = "assets/videos/" + (portrait ? "overview-mobile" : name)
  video.classList.toggle("portrait", portrait)
  video.poster = path + ".jpg"
  video.src = path + ".mp4"
  document.querySelector("#description").textContent = clips[name]
  if (play) video.play().catch(() => {})
}

choose(document.querySelector("#clips"), button => showClip(button.dataset.clip, true))
if (mobile.matches) showClip("overview", false)
mobile.addEventListener("change", () => {
  if (document.querySelector("#clips [aria-pressed=true]").dataset.clip === "overview") {
    showClip("overview", !video.paused)
  }
})

const finding = document.querySelector("#finding")
const figure = document.querySelector("#analysis img")
const caption = document.querySelector("#analysis figcaption")

choose(document.querySelector("#studies"), button => {
  const key = button.dataset.figure
  const study = studies[key]
  const path = "assets/figures/" + key
  finding.textContent = study.text
  figure.src = path + ".png"
  figure.alt = study.alt
  figure.width = study.width
  figure.height = study.height
  figure.parentElement.href = path + ".pdf"
  figure.parentElement.setAttribute("aria-label", study.title + " Open PDF")
  const title = document.createElement("strong")
  title.textContent = study.title
  caption.replaceChildren(title, " " + study.caption)
})

const dataset = document.querySelector("#dataset")
const table = document.querySelector("tbody")

function showResults() {
  const {puzzles, pairs, results} = scores[dataset.value]
  const count = pairs.toLocaleString("en-US")
  document.querySelector("#sample").textContent = puzzles + " puzzles · " + count + " cases"
  const first = Math.max(...results.map(row => row[1]))
  const joint = Math.max(...results.map(row => row[2]))
  table.replaceChildren()
  for (const [agent, original, both, replay, revised, kept, repaired, failed] of results) {
    const row = table.insertRow()
    const label = document.createElement("th")
    label.scope = "row"
    label.textContent = agent
    row.append(label)
    const values = [original.toFixed(1) + "%", both.toFixed(1) + "%", replay, revised,
      replay ? kept + "/" + replay : "N/A", failed ? repaired + "/" + failed : "N/A"]
    for (const value of values) row.insertCell().textContent = value
    if (original === first) row.cells[1].className = "best"
    if (both === joint) row.cells[2].className = "best"
  }
}

choose(document.querySelector("#metrics"), button => {
  document.querySelector("table").dataset.columns = button.dataset.columns
})
dataset.addEventListener("change", showResults)
showResults()

const copy = document.querySelector("#copy")
const code = document.querySelector("#citation code")
let resetLabel
copy.addEventListener("click", async () => {
  const label = copy.querySelector("span")
  try {
    await navigator.clipboard.writeText(code.textContent)
    label.textContent = "Copied"
  } catch {
    const selection = window.getSelection()
    selection.selectAllChildren(code)
    if (document.execCommand("copy")) {
      selection.removeAllRanges()
      label.textContent = "Copied"
    } else {
      label.textContent = "Selected"
    }
  }
  clearTimeout(resetLabel)
  resetLabel = setTimeout(() => { label.textContent = "Copy" }, 2200)
})
