const darkMoon = document.querySelector('.dark')
const body = document.querySelector('.dark-mode')
const logo = document.querySelector('.logo-img')

darkMoon.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode')

    if (document.body.classList.contains('dark-mode')) {
        darkMoon.src = "resources/Moon_fill.svg"
        logo.src = "resources/logo-dark.svg"
    }
    else {
        darkMoon.src = "resources/Sun_fill.svg"
        logo.src = "resources/logo-light.svg"
    }
})