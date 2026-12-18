// Motion for the portfolio: Lenis smooth scroll driven by the GSAP ticker,
// ScrollTrigger reveals, a scroll-scrubbed strip, and a Vanta NET hero on desktop.
(() => {
  document.getElementById('yr').textContent = new Date().getFullYear();

  // Local time in Pune on the tools desktop
  const clock = document.getElementById('clock');
  const tick = () => {
    clock.textContent = 'Pune ' + new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata'
    }).format(new Date());
  };
  tick();
  setInterval(tick, 30000);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Lenis: one driver only, the GSAP ticker
  if (window.Lenis) {
    const lenis = new Lenis({ autoRaf: false, anchors: { offset: -72 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  if (reduce) return;

  const ease = 'expo.out';

  // One entrance on load: hero lines rise, then copy and window fade in
  gsap.from('.hero-title .line > span', { yPercent: 105, duration: 0.9, ease, stagger: 0.08 });
  gsap.from(['.meta', '.hero-sub', '.cta'], { y: 12, opacity: 0, duration: 0.6, ease, stagger: 0.06, delay: 0.2 });
  gsap.from('.win-photo', { y: 24, opacity: 0, duration: 0.8, ease, delay: 0.3 });

  // Scroll reveals, batched so neighbours enter together with a small stagger
  gsap.set('.reveal', { y: 12, opacity: 0 });
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.5, ease, stagger: 0.05, overwrite: true })
  });

  // Strip slides sideways as you scroll past it
  gsap.fromTo('.strip-track', { xPercent: 0 }, {
    xPercent: -30,
    ease: 'none',
    scrollTrigger: { trigger: '.strip', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // Photo window drifts slightly as the hero scrolls away
  gsap.to('.win-photo', {
    y: -40,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // Vanta NET behind the hero, desktop only, loaded after the page
  const net = document.getElementById('net');
  if (!net || window.innerWidth < 900) return;

  const load = (src) => new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = fail;
    document.body.appendChild(s);
  });

  const start = () => load('assets/vendor/three.min.js')
    .then(() => load('assets/vendor/vanta.net.min.js'))
    .then(() => {
      VANTA.NET({
        el: net,
        THREE: window.THREE,
        mouseControls: true,
        touchControls: false,
        gyroControls: false,
        scale: 1,
        color: 0xd7ec3f,
        backgroundColor: 0x0e0e0d,
        points: 9,
        maxDistance: 22,
        spacing: 18,
        showDots: true
      });
      // Stop rendering once the hero is off screen
      ScrollTrigger.create({
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        onLeave: () => (net.style.visibility = 'hidden'),
        onEnterBack: () => (net.style.visibility = 'visible')
      });
    })
    .catch(() => {});

  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1500 });
  else setTimeout(start, 600);
})();
