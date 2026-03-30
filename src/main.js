import './styles.css'

const body = document.body
const header = document.querySelector('[data-header]')
const nav = document.querySelector('[data-nav]')
const menuToggle = document.querySelector('[data-menu-toggle]')
const navLinks = document.querySelectorAll('.site-nav a')
const revealItems = document.querySelectorAll('.reveal')
const galleryRoot = document.querySelector('[data-gallery]')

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

if (galleryRoot) {
  const galleryImage = galleryRoot.querySelector('[data-gallery-image]')
  const galleryTitle = galleryRoot.querySelector('[data-gallery-title]')
  const galleryCount = galleryRoot.querySelector('[data-gallery-count]')
  const galleryThumbs = galleryRoot.querySelector('[data-gallery-thumbs]')
  const prevButton = galleryRoot.querySelector('[data-gallery-prev]')
  const nextButton = galleryRoot.querySelector('[data-gallery-next]')

  const galleryItems = [
    '1_sectionA.jpg',
    '2_SectionS.jpg',
    '2_sectionB_v2.jpg',
    '3_sectionL_v3.jpg',
    '4_phaseC.jpg',
    '5_PhaseB.jpg',
    '6_PhaseA_detail_v3.jpg',
    'Tribus_section_s_b.jpg',
    'tribus_section_A-1_v2.jpg',
    'tribus_section_a1.jpg',
    'tribus_section_a1_f.jpg',
    'tribus_section_a1_v2.jpg',
    'tribus_section_a3.jpg',
    'tribus_section_a3_p1_f.jpg',
    'tribus_section_a3_p2_f.jpg',
    'tribus_section_a5.jpg',
    'tribus_section_a5_f.jpg',
    'tribus_section_a6_f.jpg',
  ].map((fileName) => {
    const label = fileName
      .replace(/\.[^.]+$/, '')
      .replace(/[_-]+/g, ' ')
      .replace(/\bv(\d+)\b/gi, 'Version $1')
      .replace(/\bf\b/gi, 'Final')
      .replace(/\bp(\d+)\b/gi, 'Part $1')
      .replace(/\s+/g, ' ')
      .trim()

    return {
      src: `/media/downloads/${fileName}`,
      title: label.replace(/\b\w/g, (char) => char.toUpperCase()),
      alt: `Tribus Industrial Park gallery view: ${label}`,
    }
  })

  let activeIndex = 0

  const renderGallery = (index) => {
    activeIndex = (index + galleryItems.length) % galleryItems.length
    const activeItem = galleryItems[activeIndex]

    if (galleryImage instanceof HTMLImageElement) {
      galleryImage.src = activeItem.src
      galleryImage.alt = activeItem.alt
    }

    if (galleryTitle) {
      galleryTitle.textContent = activeItem.title
    }

    if (galleryCount) {
      galleryCount.textContent = `${activeIndex + 1} / ${galleryItems.length}`
    }

    const thumbButtons = galleryThumbs?.querySelectorAll('.gallery-thumb') ?? []
    thumbButtons.forEach((button, buttonIndex) => {
      const isActive = buttonIndex === activeIndex
      button.classList.toggle('is-active', isActive)
      button.setAttribute('aria-pressed', String(isActive))
    })
  }

  galleryItems.forEach((item, index) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'gallery-thumb'
    button.setAttribute('aria-label', `Show ${item.title}`)
    button.setAttribute('aria-pressed', 'false')

    const image = document.createElement('img')
    image.src = item.src
    image.alt = item.alt
    button.append(image)

    button.addEventListener('click', () => {
      renderGallery(index)
    })

    galleryThumbs?.append(button)
  })

  prevButton?.addEventListener('click', () => renderGallery(activeIndex - 1))
  nextButton?.addEventListener('click', () => renderGallery(activeIndex + 1))

  galleryRoot.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') renderGallery(activeIndex - 1)
    if (event.key === 'ArrowRight') renderGallery(activeIndex + 1)
  })

  renderGallery(0)
}

syncHeader()
