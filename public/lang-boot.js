/*
 * Runs synchronously in <head> before first paint so the Arabic layout and
 * hero preload are applied before React boots. Kept as an external file so the
 * Content Security Policy can forbid inline scripts.
 */
;(function () {
  var pathname = location.pathname.replace(/\/+$/, '') || '/'
  var isArabic = pathname === '/ar' || pathname.indexOf('/ar/') === 0
  var root = document.documentElement
  root.lang = isArabic ? 'ar' : 'fr'
  root.dir = isArabic ? 'rtl' : 'ltr'

  var homePaths = ['/', '/ar', '/lessive/oceanic-5l', '/ar/lessive/oceanic-5l']
  if (homePaths.indexOf(pathname) === -1) return

  var preload = document.createElement('link')
  preload.rel = 'preload'
  preload.as = 'image'
  preload.setAttribute('fetchpriority', 'high')
  preload.setAttribute('imagesizes', '100vw')

  if (window.matchMedia('(max-width: 760px)').matches) {
    preload.setAttribute(
      'imagesrcset',
      '/assets/oceanic-hero-mobile-480.webp 480w, /assets/oceanic-hero-mobile-720.webp 720w, /assets/oceanic-hero-mobile.webp 931w',
    )
  } else {
    preload.setAttribute(
      'imagesrcset',
      '/assets/oceanic-hero-640.webp 640w, /assets/oceanic-hero-960.webp 960w, /assets/oceanic-hero-1280.webp 1280w, /assets/oceanic-hero-1600.webp 1600w, /assets/oceanic-hero.webp 1881w',
    )
  }
  document.head.appendChild(preload)
})()
