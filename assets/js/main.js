const nameInput = document.querySelector("#name_input")
const emailInput = document.querySelector("#email_input")
const descInput = document.querySelector("#desc_input")
const sendTg = document.querySelector("#send_tg")
const TOKEN = "8113774630:AAFEuub6GQQBikLuUajUoVDJgzbPRBJe3yM";
const CHAT_ID = "7875164051"
const URL = `https://api.telegram.org/bot${TOKEN}/sendMessage`
sendTg.addEventListener("click", (e) => {
    e.preventDefault()
    async function sendMessage() {
        let messages = {
            name: nameInput.value,
            email: emailInput.value,
            description: descInput.value
        }

        let textMessage =
            `📝 Yangi xabar:\n` +
            `👤 Ism: ${messages.name}\n` +
            `📧 Email: ${messages.email}\n` +
            `💬 Tavsif: ${messages.description}`;

        const request = await fetch(URL, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: textMessage,
                parse_mode: "HTML"
            })
        })
        const response = await request.json();
        console.log("Text bordi:", response);
    }
    sendMessage()


})

const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId),
        nav = document.getElementById(navId)

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle', 'nav-menu')
const navLink = document.querySelectorAll('.nav__link')

function linkAction() {
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))
const sections = document.querySelectorAll('section[id]')

function scrollActive() {
    const scrollY = window.pageYOffset

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id')

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active')
        } else {
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active')
        }
    })
}
window.addEventListener('scroll', scrollActive)
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text', {});
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img', { delay: 400 });
sr.reveal('.home__social-icon', { interval: 200 });
sr.reveal('.skills__data, .work__img, .contact__input', { interval: 200 }); 
