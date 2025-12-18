const projectSection = document.getElementById("projects")
document.getElementsByClassName("project")
const twEl = document.getElementById('typewriter');
if (twEl && window.Typewriter) {
  const tw = new Typewriter(twEl, { loop: true, delay: 35, deleteSpeed: 20 });
  tw
    .typeString("Frontend Developer")
    .pauseFor(1000)
    .deleteAll()
    .typeString("UI Engineer")
    .pauseFor(1000)
    .deleteAll()
    .typeString("New Developer")
    .pauseFor(1000)
    .start();
}

// Particles.js configuration
particlesJS("particles-js", {
  particles: {
    number: { value: 100 },
    shape: { type: "circle" },
    color: { value: "#000000" }, // particles color
    size: { value: 3 },
    move: { speed: 2 },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#000000" // line color
    },
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: true, mode: "push" },
    },
  },
});

