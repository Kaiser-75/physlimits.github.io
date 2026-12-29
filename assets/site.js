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
  Taxonomy: {
    text: "Agents edited 228 of the 241 plans that stopped working. Only 88 edits led to a different move the simulator allowed. For example, adding a two-second wait changes nothing if the simulator already makes the agent wait that long.",
    alt: "Four pairs of scenes show a ball stuck on a ledge, a bar tipping away from a wall, a tool overlapping a wall and two balls missing a goal. The lower row shows successful moves.",
    title: "Figure 5. Four ways a revision can fail.",
    caption: "Compare each failed attempt above with the solution below. From left to right, the agent repeats the same moves, tips the bar the wrong way, places a tool inside a wall or changes a plan that would have worked."
  },
  Feedback: {
    text: "In a separate experiment, we tested the same 241 failed plans again. Agents fixed 26 without seeing the replay result, 40 when asked to check the new rule and 60 when told the result. They received no hints about what to change.",
    alt: "Blue bars show results with the replay outcome hidden. Orange bars show results when agents learned the outcome. The left chart counts changes in action and the right chart counts successful repairs, both as percentages.",
    title: "Figure 6. What changes when agents know the result?",
    caption: "Showing the result led agents to try a different move in 219 cases, up from 85. In I-PHYRE, they went from fixing none of the 30 failed plans to fixing 12. In Kinetix, they fixed just one more."
  },
  PhysLimits_Repair: {
    text: "How far was the nearest solution? In 140 of the 152 PHYRE cases where the original plan failed, no allowed ball size worked at the original position. The agent had to move the ball to a different cell.",
    alt: "With the replay result shown, agents solved 40.3% of one-step cases, 12.5% of two-step cases and no cases that needed three or more steps.",
    title: "Figure 7. Larger changes were harder to find.",
    caption: "One step means moving the ball one cell horizontally or vertically, or changing its radius by four pixels. After seeing the replay result, agents solved 40% of cases that needed just one step. They tried a different placement in 51 of the 53 cases that needed at least three steps but solved none."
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
studies.StartOver = {
  text: finding.textContent,
  alt: figure.alt,
  title: caption.querySelector("strong").textContent,
  caption: caption.lastChild.textContent.trim()
}

choose(document.querySelector("#studies"), button => {
  const key = button.dataset.figure
  const study = studies[key]
  const path = "assets/figures/" + key
  finding.textContent = study.text
  figure.src = path + ".png"
  figure.alt = study.alt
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
