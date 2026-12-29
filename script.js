const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const motionAllowed = !motionPreference.matches;
const gsap = window.gsap;

document.documentElement.classList.remove("no-js");
document.documentElement.classList.add("js-ready");

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

const revealItems = document.querySelectorAll("[data-reveal]");

if (motionAllowed && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      element.classList.add("is-visible");
      if (gsap) {
        gsap.fromTo(element, { autoAlpha: 0, y: 18 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "opacity,visibility,transform"
        });
      }
      observer.unobserve(element);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const typedRole = document.querySelector("#typed-role");
const roles = ["Software Developer", "Python Developer", "AI & ML Enthusiast"];

if (typedRole && motionAllowed) {
  let roleIndex = 0;
  let letterIndex = roles[0].length;
  let deleting = true;

  const typeNext = () => {
    const role = roles[roleIndex];
    letterIndex += deleting ? -1 : 1;
    typedRole.textContent = role.slice(0, letterIndex);

    if (letterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      window.setTimeout(typeNext, 280);
      return;
    }

    if (letterIndex === roles[roleIndex].length) {
      deleting = true;
      window.setTimeout(typeNext, 1500);
      return;
    }

    window.setTimeout(typeNext, deleting ? 34 : 62);
  };

  window.setTimeout(typeNext, 1700);
} else if (typedRole) {
  typedRole.textContent = "Software Developer | Python Developer | AI & ML Enthusiast";
}

if (motionAllowed) {
  const tiltTargets = document.querySelectorAll("#portrait-frame, .skill-card, .project-card");

  tiltTargets.forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const bounds = element.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
      const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
      const intensity = element.id === "portrait-frame" ? 5 : 2.5;
      const tilt = {
        rotationX: -vertical * intensity,
        rotationY: horizontal * intensity,
        transformPerspective: 900,
        transformOrigin: "center",
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto"
      };

      if (gsap) {
        gsap.to(element, tilt);
      } else {
        element.style.transform = `perspective(900px) rotateX(${tilt.rotationX}deg) rotateY(${tilt.rotationY}deg)`;
      }
    });

    element.addEventListener("pointerleave", () => {
      if (gsap) {
        gsap.to(element, { rotationX: 0, rotationY: 0, duration: 0.5, ease: "power2.out" });
      } else {
        element.style.transform = "";
      }
    });
  });
}

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio message from ${formData.get("name")}`);
  const body = encodeURIComponent(
    `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`
  );

  formNote.textContent = "Opening your email app with this message…";
  window.location.href = `mailto:chidanandkumbar150@gmail.com?subject=${subject}&body=${body}`;
});

async function initializeScene() {
  const canvas = document.querySelector("#scene-canvas");
  if (!canvas) return;

  try {
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.172.0/build/three.module.js");
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x070b15, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.z = 9;

    const ambientLight = new THREE.AmbientLight(0x809cff, 1.1);
    const blueLight = new THREE.PointLight(0x388bff, 16, 18);
    const purpleLight = new THREE.PointLight(0x965cff, 12, 16);
    blueLight.position.set(-2.2, 1.3, 3.2);
    purpleLight.position.set(2.4, -1.6, 2.5);
    scene.add(ambientLight, blueLight, purpleLight);

    const field = new THREE.Group();
    const core = new THREE.Group();
    scene.add(field, core);

    const coreGeometry = new THREE.IcosahedronGeometry(1.05, 1);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x58aaff,
      wireframe: true,
      transparent: true,
      opacity: 0.44
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    core.add(coreMesh);

    const innerGeometry = new THREE.IcosahedronGeometry(0.52, 1);
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: 0x9e7aff,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    innerMesh.rotation.set(0.5, 0.7, 0.1);
    core.add(innerMesh);

    const blueRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.008, 8, 160),
      new THREE.MeshBasicMaterial({ color: 0x48a7ff, transparent: true, opacity: 0.44 })
    );
    blueRing.rotation.set(1.14, 0.28, 0.2);
    core.add(blueRing);

    const violetRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.006, 8, 140),
      new THREE.MeshBasicMaterial({ color: 0xa57aff, transparent: true, opacity: 0.38 })
    );
    violetRing.rotation.set(0.48, 1.1, -0.5);
    core.add(violetRing);

    const satellite = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.18, 0),
      new THREE.MeshBasicMaterial({ color: 0x67d7ff, wireframe: true, transparent: true, opacity: 0.75 })
    );
    satellite.position.set(2.05, 0.82, 0.2);
    core.add(satellite);

    const particleCount = window.innerWidth < 680 ? 115 : 210;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      particlePositions[index * 3] = (Math.random() - 0.5) * 15;
      particlePositions[index * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[index * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0x8cbeff,
        size: 0.018,
        transparent: true,
        opacity: 0.58,
        sizeAttenuation: true
      })
    );
    field.add(particles);

    const pointer = { x: 0, y: 0 };
    const targetPointer = { x: 0, y: 0 };
    let scrollProgress = 0;
    let animationFrame = 0;
    let previousTime = 0;

    const positionScene = () => {
      const aspect = window.innerWidth / window.innerHeight;
      core.position.x = aspect < 0.8 ? 1.15 : Math.min(3.35, aspect * 2.5);
      core.position.y = aspect < 0.8 ? -0.1 : 0.12;
    };

    const resizeScene = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.fov = width < 680 ? 55 : 48;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      positionScene();
      if (!motionAllowed) renderer.render(scene, camera);
    };

    const renderFrame = (time = 0) => {
      if (document.hidden) return;
      const delta = Math.min((time - previousTime) / 1000 || 0, 0.04);
      previousTime = time;
      pointer.x += (targetPointer.x - pointer.x) * 0.035;
      pointer.y += (targetPointer.y - pointer.y) * 0.035;
      core.rotation.x += delta * 0.07 + (pointer.y * 0.13 - core.rotation.x) * 0.012;
      core.rotation.y += delta * 0.11 + (pointer.x * 0.17 - core.rotation.y) * 0.012;
      core.rotation.z += delta * 0.025;
      field.rotation.y -= delta * 0.006;
      field.rotation.x = pointer.y * 0.018;
      core.position.y = (window.innerWidth / window.innerHeight < 0.8 ? -0.1 : 0.12) + pointer.y * 0.12 - scrollProgress * 0.42;
      core.position.x += ((window.innerWidth / window.innerHeight < 0.8 ? 1.15 : Math.min(3.35, window.innerWidth / window.innerHeight * 2.5)) + pointer.x * 0.14 - core.position.x) * 0.014;
      satellite.rotation.x += delta * 0.2;
      satellite.rotation.y += delta * 0.26;
      renderer.render(scene, camera);
      if (motionAllowed) animationFrame = window.requestAnimationFrame(renderFrame);
    };

    positionScene();
    renderer.render(scene, camera);

    if (motionAllowed) {
      animationFrame = window.requestAnimationFrame(renderFrame);
      window.addEventListener("pointermove", (event) => {
        targetPointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
        targetPointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });
      window.addEventListener("scroll", () => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      }, { passive: true });
    }

    window.addEventListener("resize", resizeScene, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && motionAllowed) {
        previousTime = 0;
        window.cancelAnimationFrame(animationFrame);
        animationFrame = window.requestAnimationFrame(renderFrame);
      }
    });
  } catch (error) {
    canvas.dataset.fallback = "true";
    console.warn("The 3D background could not be initialized.", error);
  }
}

initializeScene();