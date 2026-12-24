import * as THREE from 'three';

// Brand base hue (matches --hue in site.css); every colour below is a tint or shade of it.
const HUE = 336 / 360;
const tone = (s: number, l: number) => new THREE.Color().setHSL(HUE, s, l);

/** A slowly turning two-tier cake with drips, a candle and orbiting sprinkles. Returns a cleanup function. */
export function mountCakeScene(canvas: HTMLCanvasElement): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 2.2, 9);
  camera.lookAt(0, 0.6, 0);

  scene.add(new THREE.HemisphereLight(tone(0.9, 0.97), tone(0.5, 0.55), 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(4, 6, 5);
  scene.add(key);

  const cake = new THREE.Group();
  const mat = (s: number, l: number, rough = 0.55) => new THREE.MeshStandardMaterial({ color: tone(s, l), roughness: rough });

  const tier = (r: number, h: number, y: number, s: number, l: number) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64), mat(s, l));
    m.position.y = y;
    cake.add(m);
    // Drip ring: small capsules hanging off the top edge.
    const drips = 26;
    const dripMat = mat(0.62, 0.42, 0.3);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.02, r + 0.02, 0.08, 64), dripMat);
    top.position.y = y + h / 2;
    cake.add(top);
    for (let i = 0; i < drips; i++) {
      const len = 0.12 + ((i * 37) % 11) / 30;
      const d = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, len, 4, 8), dripMat);
      const a = (i / drips) * Math.PI * 2;
      d.position.set(Math.cos(a) * (r + 0.02), y + h / 2 - len / 2 - 0.02, Math.sin(a) * (r + 0.02));
      cake.add(d);
    }
  };
  tier(1.6, 1.1, 0, 0.55, 0.88);
  tier(1.05, 0.9, 1.0, 0.7, 0.8);

  const plate = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.08, 64), mat(0.2, 0.96, 0.3));
  plate.position.y = -0.6;
  cake.add(plate);

  const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 16), mat(0.3, 0.97));
  candle.position.y = 1.75;
  cake.add(candle);
  const flame = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 16, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color().setHSL(0.11, 1, 0.65) }),
  );
  flame.scale.set(1, 1.7, 1);
  flame.position.y = 2.15;
  cake.add(flame);
  const glow = new THREE.PointLight(0xffc27a, 1.2, 4);
  glow.position.y = 2.2;
  cake.add(glow);

  scene.add(cake);

  // Sprinkles: one instanced mesh so hundreds cost one draw call.
  const COUNT = 220;
  const sprinkles = new THREE.InstancedMesh(
    new THREE.CapsuleGeometry(0.035, 0.14, 2, 6),
    new THREE.MeshStandardMaterial({ roughness: 0.4 }),
    COUNT,
  );
  const seeds = Array.from({ length: COUNT }, (_, i) => ({
    r: 2.4 + ((i * 7919) % 100) / 30,
    a: (i / COUNT) * Math.PI * 2 * 3.1,
    y: -1 + ((i * 104729) % 100) / 28,
    spin: 0.2 + ((i * 31) % 10) / 20,
  }));
  // Rainbow sprinkles: the one place that steps outside the brand hue, on purpose.
  const palette = [0xff4d6d, 0xff9f1c, 0xffd60a, 0x38b000, 0x00b4d8, 0x7b2cbf, 0xff70a6].map((c) => new THREE.Color(c));
  seeds.forEach((_, i) => sprinkles.setColorAt(i, palette[i % palette.length]));
  scene.add(sprinkles);
  const dummy = new THREE.Object3D();

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the cake on the right on wide screens, centred behind the text on phones.
    cake.position.x = w > 900 ? 2.6 : 0;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let px = 0;
  let py = 0;
  const onPointer = (e: PointerEvent) => {
    px = e.clientX / window.innerWidth - 0.5;
    py = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  const draw = (t: number) => {
    const s = t / 1000;
    cake.rotation.y = s * 0.25 + px * 0.6;
    cake.rotation.x = py * 0.15;
    flame.scale.y = 1.7 + Math.sin(s * 9) * 0.15;
    seeds.forEach((p, i) => {
      const a = p.a + s * 0.12 * p.spin;
      dummy.position.set(Math.cos(a) * p.r + cake.position.x, p.y + Math.sin(s + i) * 0.15, Math.sin(a) * p.r);
      dummy.rotation.set(s * p.spin, a, s * p.spin * 0.7);
      dummy.updateMatrix();
      sprinkles.setMatrixAt(i, dummy.matrix);
    });
    sprinkles.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  };

  let raf = 0;
  let visible = true;
  const loop = (t: number) => {
    draw(t);
    raf = requestAnimationFrame(loop);
  };
  const play = () => {
    if (!reduced && visible && !document.hidden && !raf) raf = requestAnimationFrame(loop);
  };
  const pause = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) play();
    else pause();
  });
  io.observe(canvas);
  const onVis = () => (document.hidden ? pause() : play());
  document.addEventListener('visibilitychange', onVis);

  draw(0);
  canvas.classList.add('is-ready');
  play();

  return () => {
    pause();
    io.disconnect();
    ro.disconnect();
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVis);
    renderer.dispose();
  };
}
