/**
 * Procedural 3D Vintage Hurricane Lantern (Three.js WebGL)
 * Modeled after a classic black wrought-iron kerosene lantern:
 * - Stepped fuel base + knurled filler cap
 * - Curved glass hurricane globe + crossed wire guard cage
 * - Flickering warm teardrop filament flame + live PointLight
 * - Twin curved side air-tubes + eyelets + bail wire handle
 * - Vented matte-black chimney hood + glowing vent holes + top hanging loop
 *
 * Viewpoint: Top-down desk perspective that shifts smoothly in 3D as the user
 * scrolls past each lantern (plus subtle pointer parallax).
 */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

function createGlowTexture(innerColor, midColor, outerColor) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.28, midColor);
  grad.addColorStop(0.65, outerColor);
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildHurricaneLantern() {
  const root = new THREE.Group();

  // Shared PBR Materials
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x1a1716,
    metalness: 0.78,
    roughness: 0.42,
  });

  const ironDarkMat = new THREE.MeshStandardMaterial({
    color: 0x121010,
    metalness: 0.68,
    roughness: 0.52,
  });

  const brassAccentMat = new THREE.MeshStandardMaterial({
    color: 0x7c6132,
    metalness: 0.85,
    roughness: 0.34,
  });

  const wireMat = new THREE.MeshStandardMaterial({
    color: 0x24201f,
    metalness: 0.82,
    roughness: 0.36,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffecc2,
    emissive: 0xffa834,
    emissiveIntensity: 0.35,
    roughness: 0.08,
    metalness: 0.06,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const glassRimMat = new THREE.MeshBasicMaterial({
    color: 0xffd984,
    transparent: true,
    opacity: 0.32,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  // 1. Base & Fuel Tank (LatheGeometry)
  const basePoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(1.06, 0.0),
    new THREE.Vector2(1.09, 0.06),
    new THREE.Vector2(0.95, 0.17),
    new THREE.Vector2(0.94, 0.42),
    new THREE.Vector2(0.88, 0.54),
    new THREE.Vector2(0.68, 0.66),
    new THREE.Vector2(0.45, 0.72),
    new THREE.Vector2(0.42, 0.82),
    new THREE.Vector2(0.0, 0.82),
  ];
  const baseMesh = new THREE.Mesh(new THREE.LatheGeometry(basePoints, 48), ironMat);
  root.add(baseMesh);

  // Subtle decorative bead ring around base shoulder
  const baseRim = new THREE.Mesh(new THREE.TorusGeometry(0.94, 0.025, 12, 48), ironMat);
  baseRim.rotation.x = Math.PI / 2;
  baseRim.position.y = 0.42;
  root.add(baseRim);

  // Fuel filler cap on the front shoulder (just like the photo)
  const capGroup = new THREE.Group();
  const capNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.14, 24), ironMat);
  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.07, 24), ironMat);
  capTop.position.y = 0.09;
  const capRing = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.015, 8, 24), brassAccentMat);
  capRing.rotation.x = Math.PI / 2;
  capRing.position.y = 0.12;
  capGroup.add(capNeck, capTop, capRing);
  capGroup.position.set(0.0, 0.62, 0.66);
  capGroup.rotation.x = 0.36;
  root.add(capGroup);

  // 2. Inner Burner Dish & Glowing Flame Bulb
  const burnerPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.08, 32), brassAccentMat);
  burnerPlate.position.y = 0.86;
  root.add(burnerPlate);

  // Flame filament core (teardrop Lathe)
  const flamePoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.14, 0.06),
    new THREE.Vector2(0.22, 0.28),
    new THREE.Vector2(0.18, 0.56),
    new THREE.Vector2(0.09, 0.86),
    new THREE.Vector2(0.0, 1.06),
  ];
  const flameGeo = new THREE.LatheGeometry(flamePoints, 24);
  const flameCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfffce2,
  });
  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: 0xffae34,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const flameGroup = new THREE.Group();
  flameGroup.position.y = 0.94;
  const flameCore = new THREE.Mesh(flameGeo, flameCoreMat);
  flameCore.scale.set(0.75, 0.88, 0.75);
  const flameHalo = new THREE.Mesh(flameGeo, flameOuterMat);
  flameHalo.scale.set(1.25, 1.08, 1.25);
  flameGroup.add(flameCore, flameHalo);
  root.add(flameGroup);

  // Additive volumetric glow sprite inside the globe
  const flameSpriteMat = new THREE.SpriteMaterial({
    map: createGlowTexture(
      "rgba(255, 250, 215, 0.95)",
      "rgba(255, 198, 86, 0.52)",
      "rgba(240, 132, 26, 0.14)"
    ),
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
  const flameSprite = new THREE.Sprite(flameSpriteMat);
  flameSprite.position.set(0, 1.48, 0);
  flameSprite.scale.set(2.55, 2.55, 1);
  root.add(flameSprite);

  // Ground warm light pool disk resting on the desk surface
  const deskGlowMat = new THREE.MeshBasicMaterial({
    map: createGlowTexture(
      "rgba(255, 224, 132, 0.62)",
      "rgba(255, 186, 72, 0.28)",
      "rgba(220, 128, 30, 0.08)"
    ),
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
  const deskGlow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), deskGlowMat);
  deskGlow.rotation.x = -Math.PI / 2;
  deskGlow.position.y = 0.01;
  root.add(deskGlow);

  // 3. Bulging Glass Hurricane Globe (fuller silhouette so it clearly peeks out past the hood on tilt)
  const globePoints = [
    new THREE.Vector2(0.50, 0.86),
    new THREE.Vector2(0.76, 1.08),
    new THREE.Vector2(0.86, 1.38),
    new THREE.Vector2(0.87, 1.68),
    new THREE.Vector2(0.78, 1.96),
    new THREE.Vector2(0.58, 2.16),
  ];
  const globeGeo = new THREE.LatheGeometry(globePoints, 44);
  const globeMesh = new THREE.Mesh(globeGeo, glassMat);
  const globeGlowShell = new THREE.Mesh(globeGeo, glassRimMat);
  globeGlowShell.scale.set(0.97, 0.99, 0.97);
  root.add(globeMesh, globeGlowShell);

  // 4. Crossed Wire Guard Cage Around Globe
  const guardRing = new THREE.Mesh(new THREE.TorusGeometry(0.90, 0.02, 10, 48), wireMat);
  guardRing.rotation.x = Math.PI / 2;
  guardRing.position.y = 1.54;
  root.add(guardRing);

  const wireAngles = [0.22, -0.22];
  wireAngles.forEach((tilt) => {
    const crossRing = new THREE.Mesh(new THREE.TorusGeometry(0.89, 0.016, 8, 48), wireMat);
    crossRing.rotation.x = Math.PI / 2 + tilt * 1.45;
    crossRing.rotation.y = tilt * 1.8;
    crossRing.position.y = 1.52;
    root.add(crossRing);
  });

  // 5. Twin Curved Side Air-Tubes (Left & Right signature hurricane frame)
  [-1, 1].forEach((side) => {
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.72, 0.44, 0),
      new THREE.Vector3(side * 1.16, 0.56, 0),
      new THREE.Vector3(side * 1.24, 0.88, 0),
      new THREE.Vector3(side * 1.16, 1.65, 0),
      new THREE.Vector3(side * 1.04, 2.46, 0),
      new THREE.Vector3(side * 0.84, 2.86, 0),
      new THREE.Vector3(side * 0.46, 2.94, 0),
    ]);
    const tubeGeo = new THREE.TubeGeometry(tubeCurve, 36, 0.095, 14, false);
    const tubeMesh = new THREE.Mesh(tubeGeo, ironMat);
    root.add(tubeMesh);

    // Side hinge eyelet loop near top curve
    const eyelet = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 8, 18), wireMat);
    eyelet.position.set(side * 1.11, 2.74, 0);
    eyelet.rotation.y = Math.PI / 2;
    root.add(eyelet);
  });

  // Curved wire bail handle resting slightly tilted back for recognizable top-down silhouette
  const bailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.11, 2.74, 0),
    new THREE.Vector3(-1.26, 2.88, -0.58),
    new THREE.Vector3(-0.72, 2.98, -1.26),
    new THREE.Vector3(0.0, 3.02, -1.48),
    new THREE.Vector3(0.72, 2.98, -1.26),
    new THREE.Vector3(1.26, 2.88, -0.58),
    new THREE.Vector3(1.11, 2.74, 0),
  ]);
  const bailMesh = new THREE.Mesh(new THREE.TubeGeometry(bailCurve, 36, 0.022, 10, false), wireMat);
  root.add(bailMesh);

  // 6. Vented Upper Chimney, Stepped Hood & Top Hanging Ring
  const hoodPoints = [
    new THREE.Vector2(0.56, 2.14),
    new THREE.Vector2(0.62, 2.18),
    new THREE.Vector2(0.50, 2.30),
    new THREE.Vector2(0.47, 2.54),
    new THREE.Vector2(0.62, 2.60),
    new THREE.Vector2(0.50, 2.68),
    new THREE.Vector2(0.50, 3.04),
    new THREE.Vector2(0.56, 3.08),
    new THREE.Vector2(0.42, 3.16),
    new THREE.Vector2(0.42, 3.30),
    new THREE.Vector2(0.62, 3.36),
    new THREE.Vector2(0.38, 3.48),
    new THREE.Vector2(0.16, 3.56),
    new THREE.Vector2(0.0, 3.58),
  ];
  const hoodMesh = new THREE.Mesh(new THREE.LatheGeometry(hoodPoints, 44), ironDarkMat);
  root.add(hoodMesh);

  // Tiny warm-glowing vent holes around the burner collar (matching the photo!)
  const ventGlowMat = new THREE.MeshBasicMaterial({ color: 0xffc663 });
  const ventCount = 12;
  for (let i = 0; i < ventCount; i += 1) {
    const angle = (i / ventCount) * Math.PI * 2;
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), ventGlowMat);
    dot.position.set(Math.cos(angle) * 0.505, 2.41, Math.sin(angle) * 0.505);
    root.add(dot);
  }

  // Vented top crown slits glow (subtle warm ring under top cap)
  const topVentRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.44, 0.022, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0xffb84d, transparent: true, opacity: 0.55 })
  );
  topVentRing.rotation.x = Math.PI / 2;
  topVentRing.position.y = 3.24;
  root.add(topVentRing);

  // Top hanging wire loop ring
  const topLoopCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.14, 3.56, 0),
    new THREE.Vector3(-0.18, 3.84, 0),
    new THREE.Vector3(0.0, 3.96, 0),
    new THREE.Vector3(0.18, 3.84, 0),
    new THREE.Vector3(0.14, 3.56, 0),
  ]);
  const topLoopMesh = new THREE.Mesh(new THREE.TubeGeometry(topLoopCurve, 20, 0.024, 10, false), wireMat);
  root.add(topLoopMesh);

  // Center the lantern vertically around its midpoint so camera orbits cleanly around it
  root.position.y = -1.75;

  // Dynamic Lights
  const flameLight = new THREE.PointLight(0xffb444, 18, 12, 1.4);
  flameLight.position.set(0, -0.25, 0);

  const upperRimLight = new THREE.PointLight(0xffc978, 5.5, 9, 1.5);
  upperRimLight.position.set(0, 2.8, 0.6);

  return {
    root,
    flameGroup,
    flameSprite,
    deskGlow,
    flameLight,
    upperRimLight,
  };
}

function mountLanternInstance(container, prefersReducedMotion) {
  const canvas = container.querySelector(".lantern-canvas");
  if (!canvas) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch (_err) {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  // Strict top-down view looking vertically down onto the lantern
  camera.up.set(0, 0, -1);
  camera.position.set(0, 7.6, 0);
  camera.lookAt(0, 0, 0);

  // Atmospheric lighting: dark ambient + warm rim + subtle rose-neon bounce from site headings
  const ambient = new THREE.AmbientLight(0x2a1b22, 1.65);
  const neonKey = new THREE.DirectionalLight(0xf79ac9, 0.95);
  neonKey.position.set(-3, 6, 4);
  const warmTop = new THREE.DirectionalLight(0xffe0a3, 1.35);
  warmTop.position.set(2.5, 7, -2);
  scene.add(ambient, neonKey, warmTop);

  const lantern = buildHurricaneLantern();
  const pivot = new THREE.Group();
  pivot.add(lantern.root, lantern.flameLight, lantern.upperRimLight);

  // Slight natural placement rotation on the desk (XYZ: Y spins lantern, X tilts along screen vertical)
  const isTopRight = container.classList.contains("vintage-lamp--top-right");
  pivot.rotation.order = "XYZ";
  pivot.rotation.y = isTopRight ? -0.58 : 0.64;
  scene.add(pivot);

  const state = {
    isVisible: true,
    targetScroll: 0,
    currentScroll: 0,
    targetPointerX: 0,
    targetPointerY: 0,
    pointerX: 0,
    pointerY: 0,
    phase: isTopRight ? 0.0 : 2.3,
  };

  function resize() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(180, Math.round(rect.width || 320));
    const h = Math.max(180, Math.round(rect.height || 320));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function computeScrollProgress() {
    const rect = container.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    // 0 when lantern enters bottom of screen -> 1 as you scroll down past it to top of screen
    const raw = (vh - rect.top) / (vh + rect.height);
    return Math.max(0, Math.min(1, raw));
  }

  function applyScrollTilt(progress, px, py) {
    // Fixed strict top-down camera.
    // progress = 0 (lantern near bottom of screen): positive +X tilt -> hood leans down (+Z),
    //   so the glowing glass globe & flame visibly protrude UPWARD (-Z) toward the viewer!
    // progress = 0.5 (lantern centered): 0 tilt -> straight top-down, glass tucked under hood.
    // progress = 1 (lantern near top of screen): negative -X tilt -> hood leans up (-Z),
    //   so the glass disappears at top and visibly protrudes DOWNWARD (+Z)!
    const centered = (0.5 - Math.max(0, Math.min(1, progress))) * 2; // +1 (bottom) -> 0 (mid) -> -1 (top)
    const maxTiltX = 0.62; // ~35.5 deg smooth pitch so the glass globe cleanly emerges above then below
    pivot.rotation.x = centered * maxTiltX + py * 0.05;
    pivot.rotation.z = -px * 0.04;
  }

  let lastFrameMs = 0;

  function renderFrame(timeMs) {
    const t = timeMs * 0.001 + state.phase;
    const dt = lastFrameMs ? Math.min(0.05, (timeMs - lastFrameMs) * 0.001) : 0.016;
    lastFrameMs = timeMs;

    if (!prefersReducedMotion) {
      // Frame-rate independent exponential smoothing for buttery 60/120/144Hz motion
      const scrollEase = 1 - Math.exp(-4.2 * dt);
      const pointerEase = 1 - Math.exp(-3.6 * dt);

      state.targetScroll = computeScrollProgress();
      state.currentScroll += (state.targetScroll - state.currentScroll) * scrollEase;
      state.pointerX += (state.targetPointerX - state.pointerX) * pointerEase;
      state.pointerY += (state.targetPointerY - state.pointerY) * pointerEase;

      // Gentle, organic breathing flame flicker
      const flicker =
        Math.sin(t * 4.2) * 0.045 +
        Math.sin(t * 7.8) * 0.025 +
        Math.cos(t * 2.1) * 0.025;
      lantern.flameLight.intensity = 18 + flicker * 24;
      lantern.flameGroup.scale.set(
        1 + flicker * 0.28,
        1 + flicker * 0.42,
        1 + flicker * 0.28
      );
      lantern.flameSprite.scale.set(2.55 + flicker * 0.38, 2.55 + flicker * 0.38, 1);
      lantern.deskGlow.scale.setScalar(1 + flicker * 0.1);

      applyScrollTilt(state.currentScroll, state.pointerX, state.pointerY);
    } else {
      // Static strict top-down frame under reduced motion
      applyScrollTilt(0.5, 0, 0);
    }

    renderer.render(scene, camera);
  }

  // Mark container so CSS hides fallback dome cleanly
  container.classList.add("has-webgl");
  resize();
  state.currentScroll = computeScrollProgress();
  state.targetScroll = state.currentScroll;
  renderFrame(0);

  return {
    container,
    state,
    resize,
    renderFrame,
  };
}

function initLanterns3D() {
  const containers = Array.from(document.querySelectorAll(".vintage-lamp"));
  if (containers.length === 0) return;

  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const instances = containers
    .map((el) => mountLanternInstance(el, prefersReducedMotion))
    .filter(Boolean);

  if (instances.length === 0) return;

  // Pause rendering when a lantern is far offscreen
  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const inst = instances.find((item) => item.container === entry.target);
          if (inst) {
            inst.state.isVisible = entry.isIntersecting;
          }
        });
      },
      { rootMargin: "220px 0px 220px 0px" }
    );
    instances.forEach((inst) => observer.observe(inst.container));
  }

  if (!prefersReducedMotion) {
    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;
        instances.forEach((inst) => {
          inst.state.targetPointerX = nx;
          inst.state.targetPointerY = ny;
        });
      },
      { passive: true }
    );

    function loop(now) {
      for (let i = 0; i < instances.length; i += 1) {
        if (instances[i].state.isVisible) {
          instances[i].renderFrame(now);
        }
      }
      window.requestAnimationFrame(loop);
    }
    window.requestAnimationFrame(loop);
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      instances.forEach((inst) => {
        inst.resize();
        inst.renderFrame(performance.now());
      });
    }, 150);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLanterns3D);
} else {
  initLanterns3D();
}
