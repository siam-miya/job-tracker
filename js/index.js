
let interview = []
let rejected = []
let total = document.getElementById("totalCount")
let interviewCount = document.getElementById("interviewCount")
let rejectedCount = document.getElementById("rejectedCount")

const allCard = document.getElementById("cards")
const filterSection = document.getElementById("filter-section")

const allFilterBtn = document.getElementById("all-filter-btn")
const interviewFilterBtn = document.getElementById("interview-filter-btn")
const rejectedFilterBtn = document.getElementById("rejected-filter-btn")

const mainContainer = document.querySelector("main")

mainContainer.addEventListener("click", function (e) {

  const card = e.target.closest(".bg-\\[\\#FFFFFF\\]")
  if (!card) 
    return

  const jobName = card.querySelector(".job-name").innerText
  const jobPost = card.querySelector(".job-post").innerText
  const times = card.querySelector(".times").innerText
  const notes = card.querySelector(".notes").innerText
  const statusEl = card.querySelector(".status")
  if (e.target.classList.contains ("interview-btn")) {
    statusEl.innerText = "Interview"

    const data ={
      jobName,
      jobPost,
      times,
      status: "Interview",
      notes
    }

    if (!interview.find(item => item.jobName === jobName)) {
      interview.push(data)
    }
    rejected = rejected.filter(item => item.jobName !== jobName)
    calculateCount()
    if (!filterSection.classList.contains("hidden")) {
      renderInterview()
    }
  }
  if (e.target.classList.contains("rejected-btn")) {

    statusEl.innerText = "Rejected"

    const data ={
      jobName,
      jobPost,
      times,
      status: "Rejected",
      notes
    }

    if (!rejected.find (item => item.jobName === jobName)) {
      rejected.push(data)
    }

    interview = interview.filter(item => item.jobName !== jobName)

    calculateCount()

    if (!filterSection.classList.contains("hidden")) {
      renderRejected()
    }
  }
})

function calculateCount() {
  total.innerText = allCard.children.length
  interviewCount.innerText = interview.length
  rejectedCount.innerText = rejected.length
}

calculateCount()

function toggleStyle(id) {

  allFilterBtn.classList.remove("bg-blue-500", "text-white")
  interviewFilterBtn.classList.remove("bg-blue-500", "text-white")
  rejectedFilterBtn.classList.remove("bg-blue-500", "text-white")

  const selected = document.getElementById(id)
  selected.classList.add("bg-blue-500", "text-white")

  if (id === "all-filter-btn") {
    allCard.classList.remove("hidden")
    filterSection.classList.add("hidden")
  }

  else if (id === "interview-filter-btn") {
    allCard.classList.add("hidden")
    filterSection.classList.remove("hidden")
    renderInterview()
  }

  else if (id === "rejected-filter-btn") {
    allCard.classList.add("hidden")
    filterSection.classList.remove("hidden")
    renderRejected()
  }
}
function renderInterview() {
  filterSection.innerHTML = ""
  interview.forEach(item => {
    filterSection.innerHTML += createCard(item)
  })
}

function renderRejected () {
  filterSection.innerHTML = ""
  rejected.forEach(item => {
    filterSection.innerHTML += createCard(item)
  })
}

function createCard(data) {
  return `
    <div class="bg-[#FFFFFF] border border-[#F1F2F4] rounded-[8px] p-[24px] flex justify-between">
      <div>
        <h1 class="job-name font-semibold text-[18px] text-[#002C5C]">${data.jobName}</h1>
        <p class="job-post text-[16px] text-[#64748B] pt-[4px]">${data.jobPost}</p>
        <p class="text-[14px] text-[#64748B] py-[20px] times">${data.times}</p>
        <p class="status text-[14px] bg-[#EEF4FF] text-[#002C5C] py-[8px] px-[12px] rounded-[4px] inline-block">${data.status}</p>
        <p class="notes text-[14px] text-[#323B49] pt-[8px] pb-[20px]">${data.notes}</p>

        <div>
          <button class="border border-[#10B981] rounded-[4px] py-[8px] px-[12px] text-[#10B981] hover:text-white hover:bg-[#10B981] cursor-pointer interview-btn">
            Interview
          </button>

          <button class="border border-[#EF4444] rounded-[4px] py-[8px] px-[12px] text-[#EF4444] hover:text-white hover:bg-red-500 cursor-pointer rejected-btn">
            Rejected
          </button>
        </div>
      </div>
    </div>
  `
}