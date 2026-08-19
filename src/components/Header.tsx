import { useCallback, useEffect, useRef, useState } from 'react'
import { navLinks, property } from '../data/property'
import { Icon } from './ui/Icon'
import './Header.css'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')
  const burgerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  /*
   * Solid header once the top of the page scrolls away. Watching a sentinel
   * rather than window.scrollY keeps this correct when the page opens already
   * scrolled — a #gallery deep link, or the browser restoring scroll position.
   */
  useEffect(() => {
    const sentinel = document.getElementById('header-sentinel')
    if (!sentinel || !('IntersectionObserver' in window)) {
      const onScroll = () => setIsScrolled(window.scrollY > 24)
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsScrolled(!entry.isIntersecting),
      { threshold: 0 },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  /* Highlight the section currently in view. */
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  /* Lock the page behind the drawer, close on Escape, and manage focus. */
  useEffect(() => {
    if (!isMenuOpen) return

    const burger = burgerRef.current
    document.body.classList.add('is-locked')
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        return
      }
      if (event.key !== 'Tab') return

      const drawer = document.getElementById('mobile-menu')
      const focusable = drawer?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!focusable || focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    /* The drawer is desktop-hidden, so widening past the breakpoint closes it. */
    const desktop = window.matchMedia('(min-width: 900px)')
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false)
    }
    desktop.addEventListener('change', onBreakpoint)

    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
      burger?.focus()
    }
  }, [isMenuOpen])

  const closeMenu = useCallback(() => setIsMenuOpen(false), [])
  const toggleMenu = useCallback(() => setIsMenuOpen((open) => !open), [])

  return (
    <>
      <header className={`header${isScrolled || isMenuOpen ? ' is-solid' : ''}`}>
      <div className="header__inner shell">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand__script" aria-hidden="true">
            {property.nameDevanagari}
          </span>
          <span className="brand__name">{property.name}</span>
        </a>

        <nav className="header__nav" aria-label="Primary">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={activeId === link.id ? 'is-active' : undefined}
                  aria-current={activeId === link.id ? 'true' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a className="btn btn--primary btn--sm header__cta" href="#booking">
            Check Availability
          </a>
          <button
            type="button"
            className="header__burger"
            ref={burgerRef}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <Icon name={isMenuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      </header>

      {/*
       * Rendered outside <header>: its backdrop-filter would otherwise become
       * the containing block for these fixed elements and clip them to its box.
       */}
      <div
        className={`menu-scrim${isMenuOpen ? ' is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id="mobile-menu"
        className={`drawer${isMenuOpen ? ' is-open' : ''}`}
        aria-label="Menu"
        inert={!isMenuOpen}
      >
        <div className="drawer__head">
          <span className="drawer__brand">
            <span className="drawer__script" aria-hidden="true">
              {property.nameDevanagari}
            </span>
            <span className="drawer__name">{property.name}</span>
          </span>
          <button
            type="button"
            className="drawer__close"
            ref={closeRef}
            onClick={closeMenu}
          >
            <Icon name="close" size={20} />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav aria-label="Mobile">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={closeMenu}
                  className={activeId === link.id ? 'is-active' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="drawer__foot">
          <a
            className="btn btn--primary btn--block"
            href="#booking"
            onClick={closeMenu}
          >
            Check Availability
          </a>
          <p className="drawer__meta">
            {property.region}
          </p>
        </div>
      </aside>
    </>
  )
}
