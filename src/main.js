import './styles.css'

const body = document.body
const header = document.querySelector('[data-header]')
const nav = document.querySelector('[data-nav]')
const menuToggle = document.querySelector('[data-menu-toggle]')
const navLinks = document.querySelectorAll('.site-nav a')
const revealItems = document.querySelectorAll('.reveal')

const closeMenu = () => {
  body.classList.remove('menu-open')
  menuToggle?.setAttribute('aria-expanded', 'false')
}

const syncHeader = () => {
  if (!header) return
  header.classList.toggle('is-scrolled', window.scrollY > 18)
}

menuToggle?.addEventListener('click', () => {
  const isOpen = body.classList.toggle('menu-open')
  menuToggle.setAttribute('aria-expanded', String(isOpen))
})

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    closeMenu()
  })
})

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      revealObserver.unobserve(entry.target)
    })
  },
  { threshold: 0.15 }
)

revealItems.forEach((item) => revealObserver.observe(item))

window.addEventListener('scroll', syncHeader, { passive: true })
window.addEventListener('resize', () => {
  if (window.innerWidth > 960) {
    closeMenu()
  }
})

nav?.addEventListener('click', (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeMenu()
  }
})

syncHeader()
