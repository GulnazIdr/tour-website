fetch('header.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('header-placeholder').innerHTML = data;
        // Now attach event listeners
        const menuIcon = document.querySelector('#menu-icon');
        if (menuIcon) {
            menuIcon.addEventListener('click', showMenu);
        }
    });

function showMenu() {
    const menu = document.querySelector('#menu')
    menu.classList.toggle('visible')
}