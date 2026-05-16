const button = document.getElementById('demoBtn');
const message = document.getElementById('message');

button.addEventListener('click', () => {
  message.textContent = '🎉 Demo confirmed: app is interactive and working.';
});
