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

  var hero = isArabic ? 'oceanic-hero-ar' : 'oceanic-hero'
  var preload = document.createElement('link')
  preload.rel = 'preload'
  preload.as = 'image'
  preload.setAttribute(
    'imagesrcset',
    '/assets/' +
      hero +
      '-640.webp 640w, /assets/' +
      hero +
      '-960.webp 960w, /assets/' +
      hero +
      '-1280.webp 1280w, /assets/' +
      hero +
      '.webp 1672w',
  )
  preload.setAttribute('imagesizes', '100vw')
  preload.setAttribute('fetchpriority', 'high')
  document.head.appendChild(preload)
})()
