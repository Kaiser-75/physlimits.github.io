const pendingLink = document.querySelector('nav a[href="#"]')
if (pendingLink) {
  pendingLink.title = "arXiv link coming soon"
  pendingLink.setAttribute("aria-disabled", "true")
  pendingLink.addEventListener("click", event => event.preventDefault())
}

const clips = {
  overview: document.querySelector("#description").textContent,
  "01_order": "The simulator makes both models wait two seconds between removals. Neon keeps the same order and the ball gets stuck. Sol removes block 2 first and the ball falls.",
  "07_motor": "At half power, the green arm falls short of the blue target. Astra starts the second motor one step later and the arm reaches it.",
  "04_launch": "The simulator rounds each tool position to the nearest grid point. Astra moves the tool and both balls miss. The original placement still sends a ball into the green goal.",
  "02_bar": "With a smaller red ball, Sol’s placement tips the bar away from the wall. Astra drops the ball on the other side and the bar touches the wall.",
  "05_feedback": "With the replay result hidden, Astra chooses cell 36 and misses. After learning that the earlier plan failed, Astra moves the ball one cell to the left and solves the puzzle."
}

const studies = {
  "starting-over": {
    "title": "Figure 4. What happens when the model starts over?",
    "caption": "Starting over produced five more repairs in 486 failed replays. On 74 successful replays, models kept all 74 wins when they saw their earlier plan and only 56 when they started over.",
    "alt": "With the earlier plan, models repaired 130 of 486 failures and kept 74 of 74 wins. Starting over, they repaired 135 failures and kept 56 wins.",
    "text": "Seeing the earlier plan helped models keep a win. Starting over led them to try a different action more often, with little improvement in repair.",
    "width": 2250,
    "height": 867
  },
  "revision-failures": {
    "title": "Figure 5. Four ways a revision can fail.",
    "caption": "From left to right, the model repeats a failed action, moves the ball in the wrong direction, places a tool inside a wall, or changes a plan that still works.",
    "alt": "Four simulated puzzles show how timing, direction, placement and unnecessary changes can cost a win.",
    "text": "A new command can produce the same action. For example, two different ball sizes both shrink to the same radius when they exceed the new limit. Of 211 revisions that repeated a failed action, 190 used different commands.",
    "width": 2250,
    "height": 753
  },
  "replay-feedback": {
    "title": "Figure 6. Replay feedback improved repair in all five simulators.",
    "caption": "Across the same 485 failed replays, models changed their actions in 284 cases without feedback and 472 with it. Repairs rose from 134 to 191.",
    "alt": "Bars compare action changes and repairs with the replay outcome hidden or shown. In Virtual Tools, repair rose from 25% to 66.7%.",
    "text": "What if the model knows how the replay ended? We told it whether the plan succeeded, missed the goal or was invalid. The model had to decide how to fix it.",
    "width": 2250,
    "height": 1562
  },
  "repair-distance": {
    "title": "Figure 7. Larger changes were harder to find.",
    "caption": "With feedback, models solved 97 of 127 trials that needed one step and 22 of 137 that needed at least three. In 102 of those 137 cases, the model moved too little to reach any solution.",
    "alt": "Repair with feedback dropped from 76.4% at one step to 29.5% at two steps and 16.1% at three or more.",
    "text": "In PHYRE, we tried every legal ball placement to find the nearest solution. One step moves the ball one cell horizontally or vertically, or changes its radius by four pixels.",
    "width": 2250,
    "height": 1200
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

function fraction(wins, losses) {
  return wins + losses ? wins + "/" + (wins + losses) : "N/A"
}

function showResults() {
  const {puzzles, pairs, results} = scores[dataset.value]
  const count = pairs.toLocaleString("en-US")
  document.querySelector("#sample").textContent = puzzles + " puzzles · " + count + " pairs"
  const first = Math.max(...results.map(row => row.original))
  const joint = Math.max(...results.map(row => row.revised))
  table.replaceChildren()
  for (const {model, original, replay, revised, kept, lost, repaired, unrepaired} of results) {
    const row = table.insertRow()
    const label = document.createElement("th")
    label.scope = "row"
    label.textContent = model
    row.append(label)
    const values = [
      (100 * original / puzzles).toFixed(1) + "%",
      (100 * revised / pairs).toFixed(1) + "%",
      replay, revised, fraction(kept, lost), fraction(repaired, unrepaired)
    ]
    for (const value of values) row.insertCell().textContent = value
    if (original === first) row.cells[1].className = "best"
    if (revised === joint) row.cells[2].className = "best"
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
