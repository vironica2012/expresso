// Lenis Smooth Scroll Setup
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

// GSAP ScrollTrigger Sequence
gsap.registerPlugin(ScrollTrigger);

const storyTL = gsap.timeline({
  scrollTrigger: {
    trigger: "#story",
    start: "top top",
    end: "+=3200",
    scrub: 1,
    pin: true
  }
});

storyTL
  .to("#card1", { opacity: 1, y: 0, duration: 1.5 })
  .to("#card1", { opacity: 0, y: -20, duration: 1 })
  .to("#stream", { opacity: 1, duration: 0.5 })
  .to("#fill", { height: "85%", duration: 2 }, "-=0.5")
  .to("#card2", { opacity: 1, y: 0, duration: 1.5 }, "-=1")
  .to("#card2", { opacity: 0, y: -20, duration: 1 })
  .to("#stream", { opacity: 0, duration: 0.5 })
  .to("#card3", { opacity: 1, y: 0, duration: 1.5 });

// Interactive Modal Click Logic
const machineTrigger = document.getElementById('machine');
const menuModal = document.getElementById('coffeeMenuModal');
const closeMenuBtn = document.getElementById('closeMenuBtn');

machineTrigger.addEventListener('click', () => {
  menuModal.classList.add('active');
});

closeMenuBtn.addEventListener('click', () => {
  menuModal.classList.remove('active');
});

// Close modal when clicking outside content
menuModal.addEventListener('click', (e) => {
  if (e.target === menuModal) {
    menuModal.classList.remove('active');
  }
});