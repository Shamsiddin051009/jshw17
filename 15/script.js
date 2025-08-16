const input = document.querySelector('#project-title')
const addBtn = document.querySelector('#create-btn')
const list = document.querySelector('#project-list')

let projects = []

addBtn.addEventListener('click', () => {
  const titleValue = input.value.trim()
  if (!titleValue) return

  const project = {
    id: crypto.randomUUID(),
    title: titleValue,
    time: new Date().toLocaleTimeString().slice(0, 5)
  }

  projects.push(project)
  input.value = ""
  render()
})

function render() {
  list.innerHTML = ""
  projects.forEach(p => {
    const div = document.createElement("div")
    div.className = "project-item"
    div.textContent = `${p.title} (${p.time})`
    list.appendChild(div)
  })
}
