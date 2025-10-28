let navbar = document.querySelector(`#navbar`);
let links = document.querySelectorAll(`.nav-link`);
let logoNavbar = document.querySelector(`#logoNavbar`);
let symbol = document.querySelector(`#symbol`);
let check = false;
let collapse = document.querySelector(`#collapse`);

window.addEventListener(`scroll`, () => {
    let scrolled = window.scrollY;

    if (scrolled > 0) {
        navbar.classList.remove(`bg-black`);
        navbar.classList.add(`bg-blue`);
        collapse.classList.remove(`bg-black`);
        collapse.classList.add(`bg-blue`);
        navbar.style.height = `70px`;
        links.forEach((link) => {
            link.style.color = `var(--black)`;
        })
        logoNavbar.src = "http://127.0.0.1:5500/media/logo-b.png"
        symbol.src = "http://127.0.0.1:5500/media/symbol-b.png"
    } else {
        navbar.classList.add(`bg-black`);
        navbar.classList.remove(`bg-blue`);
        collapse.classList.add(`bg-black`);
        collapse.classList.remove(`bg-blue`);
        navbar.style.height = `140px`;
        links.forEach((link) => {
            link.style.color = `var(--blue)`;
        })
        logoNavbar.src = "http://127.0.0.1:5500/media/logo-blue.png"
        symbol.src = "http://127.0.0.1:5500/media/symbol-blue.png"



    }
});

symbol.addEventListener(`click`, () => {
    if (check == false) {
        symbol.style.transform = `rotate(-90deg)`;
        check = true
    } else {
        symbol.style.transform = `rotate(0deg)`;
        check = false
    }
})

// Chiamate Asincrone:
let firstNumber = document.querySelector(`#firstNumber`);
let secondNumber = document.querySelector(`#secondNumber`);
let thirdNumber = document.querySelector(`#thirdNumber`);
let confirm = true;

function createInterval(n, element, time) {
    let counter = 0
    let interval = setInterval(() => {
        if (counter < n) {
            counter++;
            element.innerHTML = counter;
        } else {
            console.log(`Adesso mi fermo`);
            clearInterval(interval);

        }
    }, time);

    setTimeout(() => {
        confirm = true
    }, 8000);
}
let observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting && confirm) {
            createInterval(100, firstNumber, 100);
            createInterval(200, secondNumber, 50);
            createInterval(300, thirdNumber, 20);
            confirm = false;

        }
    })
})

observer.observe(firstNumber);

let reviews = [
    { user: `Daniel`, description: `Il più bel sito d'annunci del mondo`, rank: 5 },
    { user: `Manuel`, description: `Il sito non mi soddisfa`, rank: 1 },
    { user: `Jacopo`, description: `Mi piace molto ma ha bisogno di miglioramenti`, rank: 3 },
    { user: `Loris`, description: `Bel sito davvero TOP!`, rank: 5 },
]

let swiperWrapper = document.querySelector(`.swiper-wrapper`)

reviews.forEach((recensione) => {
    let div = document.createElement(`div`);
    div.classList.add(`swiper-slide`);
    div.innerHTML = `
        <div class="card-review">
            <p class="lead text-center">${recensione.description}</p>
            <p class="h4 text-center">${recensione.user}</p>
            <div class="d-flex justify-content-center star">
            </div>
        </div>`
    swiperWrapper.appendChild(div)
});

let stars = document.querySelectorAll(`.star`)

stars.forEach((star, index) => {
    for (let i = 1; i <= reviews[index].rank; i++) {
        let icon = document.createElement(`i`);
        icon.classList.add(`fa-solid`, `fa-star`);
        star.appendChild(icon);

    };

    let difference = 5 - reviews[index].rank;

    for (let i = 1; i <= difference; i++) {
        let icon = document.createElement(`i`);
        icon.classList.add(`fa-regular`, `fa-star`);
        star.appendChild(icon);
    }
})



// Swiper
const swiper = new Swiper('.swiper', {
    // Optional parameters
    effect: "flip",
    grabCursor: true,
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    loop: true,

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

});


