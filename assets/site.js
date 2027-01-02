const pendingLink = document.querySelector('nav a[href="#"]')
if (pendingLink) {
  pendingLink.title = "arXiv link coming soon"
  pendingLink.setAttribute("aria-disabled", "true")
  pendingLink.addEventListener("click", event => event.preventDefault())
}

const clips = {
  overview: document.querySelector("#description").textContent,
  "01_order": "With a two-second wait, Neon’s order traps the ball. Sol removes block 2 first and frees it.",
  "07_motor": "At half power, the arm falls short. Starting the second motor one step later brings the target within reach.",
  "04_launch": "The original placement still works after the tool snaps to the grid. Astra moves it and both balls miss.",
  "02_bar": "Sol tips the bar away from the wall. Astra drops the smaller ball on the other side and tips the bar toward it.",
  "05_feedback": "After learning that the replay failed, Astra moves the ball one cell left and solves the puzzle."
}

const studies = {
  "original-plan": {
    "title": "Figure 4. Effect of the original plan.",
    "caption": "Starting over yielded five more repairs in 486 disrupted trials but cost 18 wins in 74 viable trials.",
    "alt": "After an unsuccessful replay, agents repaired 130 of 486 plans by revising and 135 by starting over. After a successful replay, they retained 74 of 74 wins by revising and 56 by starting over.",
    "width": 2250,
    "height": 867
  },
  "revision-failures": {
    "title": "Figure 5. Four ways a revision can fail.",
    "caption": "The top row shows failed revisions. The bottom row shows a solution for each puzzle.",
    "alt": "The agent repeats a failed action, tips the bar the wrong way, places a tool inside a wall or changes a plan that still works.",
    "width": 2250,
    "height": 753
  },
  "feedback-by-simulator": {
    "title": "Figure 6. Effect of replay feedback.",
    "caption": "With feedback, agents changed their actions in 97.3% of 485 disrupted trials but repaired only 39.4% of plans.",
    "alt": "Bars compare action changes and plan repairs in five simulators with the outcome hidden or shown. In Kinetix, agents changed their action in all 72 trials with feedback but repaired only 14 plans.",
    "width": 2250,
    "height": 1562
  },
  "phyre-repair-distance": {
    "title": "Figure 7. Repair distance in PHYRE.",
    "caption": "One step moves the ball one cell or changes its radius by four pixels. Repair drops as the nearest solution gets farther away.",
    "alt": "With the outcome shown, agents changed their action in nearly every trial. Repair fell from 76.4% at one step to 29.5% at two steps and 16.1% at three or more steps.",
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

const figure = document.querySelector("#analysis img")
const caption = document.querySelector("#analysis figcaption")

choose(document.querySelector("#studies"), button => {
  const key = button.dataset.figure
  const study = studies[key]
  const path = "assets/figures/" + key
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
const takeaways = {
  "All": "Across the five complete runs, the original plan still worked in 86% of replays. Revisions recovered 127 wins and lost 33, raising joint success by 0.9 percentage points.",
  "I-PHYRE": "Across the five complete runs, the longer wait disrupted 51 plans. Agents repeated the same failed action sequence in 41 cases and repaired only 5 plans.",
  "Kinetix": "Across the five complete runs, agents changed their actions in 53 of 72 cases where the original plan failed at lower power. Only 11 of those changes reached the goal.",
  "Virtual Tools": "Across the five complete runs, agents kept 79 of 80 wins after tools snapped to the grid. When the original placement failed, they found a solution in just 4 of 24 cases.",
  "PHYRE": "Across the five complete runs, agents repaired 104 of 325 failed plans in PHYRE (32%). In the other four simulators combined, they repaired 23 of 161 (14.3%).",
  "Phy-Q": "Across the five complete runs, the angle limit disrupted only 14 of 1,350 replays. Agents recovered three wins and lost three, leaving the total unchanged."
}

function fraction(wins, losses) {
  return wins + losses ? wins + "/" + (wins + losses) : "N/A"
}

function showResults() {
  const {puzzles, pairs, results} = scores[dataset.value]
  const count = pairs.toLocaleString("en-US")
  document.querySelector("#sample").textContent = puzzles + " puzzles · " + count + " pairs"
  document.querySelector("#takeaway").textContent = takeaways[dataset.value]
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
  document.querySelector("#results").dataset.columns = button.dataset.columns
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
