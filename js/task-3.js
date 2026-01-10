const greetings = document.getElementById('name-output')
const inputis = document.getElementById('name-input')

function change() {
  const trimmedValue = inputis.value.trim();
  greetings.textContent = trimmedValue || 'Anonymous';
}

inputis.addEventListener('input', change)