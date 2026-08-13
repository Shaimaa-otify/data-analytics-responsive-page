const hamburgerIcon = document.querySelector('.hamburger-icon');
const navMenu = document.querySelector('.nav-menu');

hamburgerIcon.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    hamburgerIcon.querySelector('img').src = isOpen ? 'icon-arrow-left.png' : 'dashIcon.png';
});