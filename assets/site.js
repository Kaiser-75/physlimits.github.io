const clips = {
  overview: "Compare the original plan, its replay under the new limit and the agent’s revision. The first two revisions recover a win. The last one loses a working solution.",
  "01_order": "I-PHYRE adds a delay between removals. Neon keeps the same order and the ball gets stuck. Sol removes block 2 first and the ball falls.",
  "07_motor": "Kinetix cuts motor power in half. Starting the second motor one step later lets Astra reach the blue target.",
  "04_launch": "Virtual Tools rounds each placement to a grid. Astra moves the tool and both balls miss. Replaying the original plan still sends a ball into the goal.",
  "02_bar": "PHYRE limits the size of the red ball. Sol’s placement tips the bar away from the wall. Astra drops the ball on the other side and the bar touches the wall.",
  "12_launch": "Two first attempts in Phy-Q, before any angle limit. Astra shoots at 2° and Qwen2.5-VL 3B at 45°. Both miss the target.",
  "05_feedback": "In PHYRE, Astra chooses cell 36 when the outcome is hidden. After learning the original plan failed, it chooses cell 35 and solves the puzzle."
}

const studies = {
  StartOver: {
    text: "We gave five agents the same tasks twice, once with their earlier plan and once without it. Starting over solved more cases where the original plan failed, but it also lost more working solutions.",
    alt: "Starting over solves 43 of 212 failed plans and preserves 27 of 65 wins. Revising solves 23 and preserves 63.",
    caption: "Both conditions allow one submission under the new limit."
  },
  Feedback: {
    text: "In a fresh comparison on the same 241 failed plans, showing the replay outcome increased the number of changed actions from 85 to 219. Successful repairs rose from 26 to 60.",
    alt: "Action changes and repairs by simulator, with the replay outcome hidden or shown.",
    caption: "Agents saw only the outcome of replay. They received no video or hint about what to change."
  },
  First_attempts: {
    text: "These five first attempts compare Astra with Qwen2.5-VL 3B. In a separate test, we gave Qwen2.5-VL 3B and 7B the same 30 successful PHYRE plans. The smaller ball made 15 plans fail. Neither model repaired any of those 15 plans.",
    alt: "First attempts by Astra and Qwen2.5-VL 3B on the same puzzle in each of the five simulators.",
    caption: "Astra is on the left and Qwen2.5-VL 3B on the right. The Qwen examples use a fixed response format."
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
studies.Taxonomy = {text: finding.textContent, alt: figure.alt, caption: caption.textContent}

choose(document.querySelector("#studies"), button => {
  const key = button.dataset.figure
  const study = studies[key]
  const path = "assets/figures/" + key
  finding.textContent = study.text
  figure.src = path + ".png"
  figure.alt = study.alt
  figure.parentElement.href = path + ".pdf"
  caption.textContent = study.caption
})

const dataset = document.querySelector("#dataset")
const table = document.querySelector("tbody")

function showResults() {
  const {puzzles, pairs, results} = scores[dataset.value]
  const count = pairs.toLocaleString("en-US")
  document.querySelector("#sample").textContent = puzzles + " puzzles · " + count + " pairs"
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
