const form = document.getElementById('registrationForm');
const message = document.getElementById('message');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const studentName = form.elements.name.value.trim();
  message.textContent = `Thank you, ${studentName}! Your sample registration has been received.`;
  form.reset();
});
