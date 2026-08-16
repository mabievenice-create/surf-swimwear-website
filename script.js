const bagCount = document.querySelector('.bag-button span');
const toast = document.querySelector('.toast');
let count = 0;

document.querySelectorAll('.quick-add').forEach((button) => {
  button.addEventListener('click', () => {
    count += 1;
    bagCount.textContent = count;
    document.querySelector('.bag-button').setAttribute('aria-label', `Shopping bag, ${count} item${count === 1 ? '' : 's'}`);
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  });
});

const menuButton = document.querySelector('.menu-button');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.textContent = isOpen ? 'Menu' : 'Close';
  document.querySelector('.site-header nav').classList.toggle('mobile-open');
});

document.querySelector('footer form').addEventListener('submit', (event) => {
  event.preventDefault();
  toast.textContent = 'Welcome to the sunny side ☀';
  toast.classList.add('show');
  event.currentTarget.reset();
  setTimeout(() => {
    toast.classList.remove('show');
    toast.textContent = 'Added to your beach bag ♡';
  }, 2400);
});
