gsap.registerPlugin(ScrollTrigger);

// Text animation
gsap.to("h1", {
  opacity: 1,
  y: -20,
  duration: 1
});

// Stats animation
gsap.to(".stats p", {
  opacity: 1,
  y: -10,
  stagger: 0.3,
  delay: 0.5
});

// Scroll animation
gsap.to(".box", {
  x: 300,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});