const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const loader = document.querySelector("#loader");
const menuToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#nav-menu");
let pageShown = false;

document.documentElement.classList.remove("no-js");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
    navMenu.classList.toggle("is-open", !expanded);
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
    });
  });
}

function showPage() {
  if (pageShown) return;
  pageShown = true;
  if (!loader) return;
  if (gsap && !reducedMotion) {
    gsap.timeline()
      .to(".loader-track i", { scaleX: 1, duration: 0.62, ease: "power2.inOut" })
      .to(loader, { autoAlpha: 0, duration: 0.42, ease: "power2.out", onComplete: () => loader.remove() })
      .fromTo(".hero-copy > *", { y: 27, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.72,
        stagger: 0.085,
        ease: "power3.out"
      }, "<0.08")
      .fromTo(".hero-art", { y: 16, rotateY: 7, autoAlpha: 0 }, {
        y: 0,
        rotateY: 0,
        autoAlpha: 1,
        duration: 1,
        ease: "power3.out"
      }, "<0.15");
  } else {
    loader.classList.add("is-done");
    window.setTimeout(() => loader.remove(), 550);
  }
}

if (document.readyState === "complete") {
  showPage();
} else {
  window.addEventListener("load", showPage, { once: true });
  window.setTimeout(showPage, 2200);
}

if (gsap && ScrollTrigger && !reducedMotion) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const revealTargets = gsap.utils.toArray(
    ".section-overline, .about-heading, .about-body, .skills-head, .skill-card, .projects-head, .project-card, .education-layout > *, .contact-layout > *"
  );

  revealTargets.forEach((element) => {
    gsap.fromTo(element, {
      autoAlpha: 0,
      y: 34,
      rotateX: element.matches(".project-card") ? 3 : 0,
      transformPerspective: 900
    }, {
      autoAlpha: 1,
      y: 0,
      rotateX: 0,
      duration: 0.82,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        once: true
      }
    });
  });

  gsap.fromTo(".skill-card", { y: 30, autoAlpha: 0 }, {
    y: 0,
    autoAlpha: 1,
    duration: 0.65,
    stagger: 0.075,
    ease: "power2.out",
    scrollTrigger: { trigger: ".skill-field", start: "top 82%", once: true }
  });

  gsap.fromTo(".project-card", { x: (index) => index % 2 === 0 ? -34 : 34, autoAlpha: 0 }, {
    x: 0,
    autoAlpha: 1,
    duration: 0.85,
    stagger: 0.14,
    ease: "power3.out",
    scrollTrigger: { trigger: ".project-stack", start: "top 84%", once: true }
  });

  ScrollTrigger.create({
    trigger: document.body,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (instance) => { window.portfolioScroll = instance.progress; }
  });
}

const roleElement = document.querySelector("#role-typing");
const roleList = ["Software Developer", "Python Developer", "AI & ML Enthusiast"];

if (roleElement && !reducedMotion) {
  let roleIndex = 0;
  let characterIndex = roleList[0].length;
  let deleting = true;

  const typeRole = () => {
    const role = roleList[roleIndex];
    characterIndex += deleting ? -1 : 1;
    roleElement.textContent = role.slice(0, characterIndex);

    if (characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roleList.length;
      window.setTimeout(typeRole, 260);
      return;
    }

    if (characterIndex === roleList[roleIndex].length) {
      deleting = true;
      window.setTimeout(typeRole, 1400);
      return;
    }

    window.setTimeout(typeRole, deleting ? 33 : 58);
  };

  window.setTimeout(typeRole, 2100);
}

if (gsap && !reducedMotion) {
  document.querySelectorAll(".magnetic").forEach((button) => {
    const moveX = gsap.quickTo(button, "x", { duration: 0.35, ease: "power3.out" });
    const moveY = gsap.quickTo(button, "y", { duration: 0.35, ease: "power3.out" });

    button.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const bounds = button.getBoundingClientRect();
      moveX((event.clientX - bounds.left - bounds.width / 2) * 0.13);
      moveY((event.clientY - bounds.top - bounds.height / 2) * 0.13);
    });

    button.addEventListener("pointerleave", () => {
      moveX(0);
      moveY(0);
    });
  });
}

if (!reducedMotion) {
  document.querySelectorAll("[data-card], #photo-shell").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.style.setProperty("--pointer-x", `${x * 100}%`);
      card.style.setProperty("--pointer-y", `${y * 100}%`);
      const intensity = card.id === "photo-shell" ? 8 : 5;
      const rotationX = (0.5 - y) * intensity;
      const rotationY = (x - 0.5) * intensity;

      if (gsap) {
        gsap.to(card, {
          rotationX,
          rotationY,
          transformPerspective: 900,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto"
        });
      } else {
        card.style.transform = `perspective(900px) rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
      }
    });

    card.addEventListener("pointerleave", () => {
      if (gsap) {
        gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.55, ease: "power2.out" });
      } else {
        card.style.transform = "";
      }
    });
  });
}

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio message from ${fields.get("name")}`);
  const body = encodeURIComponent(`Name: ${fields.get("name")}\nEmail: ${fields.get("email")}\n\n${fields.get("message")}`);
  formNote.textContent = "Opening your email app with the message…";
  window.location.href = `mailto:chidanandkumbar150@gmail.com?subject=${subject}&body=${body}`;
});

async function createUniverse() {
  const canvas = document.querySelector("#universe");
  if (!canvas) return;

  try {
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.172.0/build/three.module.js");
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x070a12, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 50);
    camera.position.z = 8.5;

    const atmosphere = new THREE.Group();
    const centerpiece = new THREE.Group();
    scene.add(atmosphere, centerpiece);

    const sphereWire = new THREE.Mesh(
      new THREE.SphereGeometry(1.05, 18, 14),
      new THREE.MeshBasicMaterial({ color: 0x54aaff, wireframe: true, transparent: true, opacity: 0.36 })
    );
    const sphereCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.74, 1),
      new THREE.MeshBasicMaterial({ color: 0x9775ff, wireframe: true, transparent: true, opacity: 0.25 })
    );
    sphereCore.rotation.set(0.4, 0.7, 0.2);

    const ringBlue = new THREE.Mesh(
      new THREE.TorusGeometry(1.52, 0.008, 6, 112),
      new THREE.MeshBasicMaterial({ color: 0x5abaff, transparent: true, opacity: 0.48 })
    );
    ringBlue.rotation.set(1.05, 0.2, 0.3);

    const ringViolet = new THREE.Mesh(
      new THREE.TorusGeometry(1.25, 0.006, 6, 96),
      new THREE.MeshBasicMaterial({ color: 0xa184ff, transparent: true, opacity: 0.38 })
    );
    ringViolet.rotation.set(0.4, 1.05, -0.5);

    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(0.37, 0.37, 0.37),
      new THREE.MeshBasicMaterial({ color: 0x70d7ff, wireframe: true, transparent: true, opacity: 0.8 })
    );
    cube.position.set(1.76, 0.68, 0.15);

    const smallCube = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.2, 0.2),
      new THREE.MeshBasicMaterial({ color: 0xa286ff, wireframe: true, transparent: true, opacity: 0.65 })
    );
    smallCube.position.set(-1.6, -0.92, -0.1);
    centerpiece.add(sphereWire, sphereCore, ringBlue, ringViolet, cube, smallCube);

    const count = window.innerWidth < 680 ? 88 : 178;
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (Math.random() - 0.5) * 16;
      positions[index * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[index * 3 + 2] = (Math.random() - 0.5) * 12 - 1;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({
      color: 0x99caff,
      size: 0.022,
      transparent: true,
      opacity: 0.58,
      sizeAttenuation: true
    }));
    atmosphere.add(stars);

    const setLayout = () => {
      const aspect = window.innerWidth / window.innerHeight;
      centerpiece.position.set(aspect < 0.76 ? 2.45 : Math.min(3.4, aspect * 2.65), 0.2, -0.4);
      camera.aspect = aspect;
      camera.fov = window.innerWidth < 680 ? 59 : 54;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.render(scene, camera);
    };

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let frameId = 0;
    let lastRender = 0;

    const draw = (timestamp = 0) => {
      frameId = window.requestAnimationFrame(draw);
      if (document.hidden || timestamp - lastRender < 32) return;
      const time = Math.min((timestamp - lastRender) / 1000, 0.05);
      lastRender = timestamp;
      pointerX += (targetX - pointerX) * 0.035;
      pointerY += (targetY - pointerY) * 0.035;
      centerpiece.rotation.x += time * 0.08 + (pointerY * 0.12 - centerpiece.rotation.x) * 0.012;
      centerpiece.rotation.y += time * 0.13 + (pointerX * 0.16 - centerpiece.rotation.y) * 0.012;
      sphereCore.rotation.y -= time * 0.11;
      ringBlue.rotation.z += time * 0.07;
      ringViolet.rotation.x -= time * 0.06;
      cube.rotation.x += time * 0.38;
      cube.rotation.y += time * 0.54;
      smallCube.rotation.x -= time * 0.32;
      smallCube.rotation.z += time * 0.48;
      atmosphere.rotation.y = pointerX * 0.014;
      centerpiece.position.y = 0.2 + pointerY * 0.11 - (window.portfolioScroll || 0) * 0.36;
      renderer.render(scene, camera);
    };

    setLayout();
    if (!reducedMotion) frameId = window.requestAnimationFrame(draw);
    window.addEventListener("resize", setLayout, { passive: true });

    if (!reducedMotion) {
      window.addEventListener("pointermove", (event) => {
        targetX = (event.clientX / window.innerWidth - 0.5) * 2;
        targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          window.cancelAnimationFrame(frameId);
        } else {
          lastRender = 0;
          frameId = window.requestAnimationFrame(draw);
        }
      });
    }
  } catch (error) {
    canvas.dataset.fallback = "true";
    console.warn("Three.js background unavailable; CSS lighting remains active.", error);
  }
}

createUniverse();