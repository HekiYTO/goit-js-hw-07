const greetings = document.getElementById('name-output')
const inputis = document.getElementById('name-input')

function change() {

greetings.textContent = `${inputis.value}`

}

inputis.addEventListener('input', change)