const container = document.querySelector('.container');
// Ги селектираме копчињата преку нивните панели
const registerBtn = document.querySelector('.toggle-left .btn');
const loginBtn = document.querySelector('.toggle-right .btn');

registerBtn.addEventListener('click', () => {
    // Поправено: classList (со едно 's')
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});
