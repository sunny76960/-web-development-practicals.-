const helloButton = document.getElementById('hello');
const helloMessage = document.getElementById('helloMessage');
helloButton.addEventListener('click', () => {
  helloMessage.textContent = 'Hello! Thanks for stopping by — have a wonderful day. ✨';
});
const menuButton = document.getElementById('menu');
const navigation = document.getElementById('nav');
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '✕' : '☰';
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
