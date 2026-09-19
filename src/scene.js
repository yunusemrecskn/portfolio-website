import * as THREE from 'three';
import { buildDesk } from './desk.js';

// mode: 'desk' (ana sayfa: 3D masa) | 'ambient' (diğer sayfalar: yıldızlar + yüzen şekiller)
export function initScene(mode = 'ambient') {
  const canvas = document.getElementById('bg');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    document.body.classList.add('no-webgl');
    return;
  }
  const coarse = matchMedia('(pointer: coarse)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.5 : 2));

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05060f, 0.02);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
  camera.position.set(0, 2.4, 9);

  const group = new THREE.Group();
  scene.add(group);

  /* Yıldız alanı */
  const STARS = coarse ? 1400 : 2600;
  const pos = new Float32Array(STARS * 3);
  const col = new Float32Array(STARS * 3);
  const tmp = new THREE.Color();
  for (let i = 0; i < STARS; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 70;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 70;
    pos[i * 3 + 2] = -Math.random() * 90 + 15;
    tmp.setHSL(0.5 + Math.random() * 0.25, 0.8, 0.7);
    col.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
    size: 0.09, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, sizeAttenuation: true,
  }));
  scene.add(stars);

  scene.add(new THREE.AmbientLight(0x6670ff, 0.6));
  const l1 = new THREE.PointLight(0x7cf7ff, 60, 30); l1.position.set(5, 4, 6);
  const l2 = new THREE.PointLight(0xff7ad9, 50, 30); l2.position.set(-6, -3, 4);
  scene.add(l1, l2);

  /* Moda göre içerik */
  let desk = null;
  const floaters = [];
  if (mode === 'desk') {
    desk = buildDesk();
    group.add(desk.group);
  } else {
    const geos = [
      new THREE.IcosahedronGeometry(1.2, 1),
      new THREE.OctahedronGeometry(1.1, 0),
      new THREE.TorusKnotGeometry(0.8, 0.22, 90, 10),
      new THREE.TorusGeometry(1, 0.05, 8, 60),
      new THREE.DodecahedronGeometry(1, 0),
    ];
    const colors = [0x7cf7ff, 0xb58cff, 0xff7ad9];
    for (let i = 0; i < 7; i++) {
      const m = new THREE.Mesh(
        geos[i % geos.length],
        new THREE.MeshBasicMaterial({ color: colors[i % 3], wireframe: true, transparent: true, opacity: 0.2 })
      );
      const side = i % 2 ? 1 : -1;
      m.position.set(side * (7 + Math.random() * 7), (Math.random() - 0.5) * 10, -3 - Math.random() * 8);
      m.userData = { s: 0.1 + Math.random() * 0.3, ph: Math.random() * 6, y0: m.position.y, sc: 0.7 + Math.random() * 1.2 };
      m.scale.setScalar(m.userData.sc);
      floaters.push(m);
      scene.add(m);
    }
  }

  /* Boyut */
  let isMobile = false;
  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    isMobile = w < 800;
  }
  addEventListener('resize', resize);
  resize();

  /* Girdi */
  const mouse = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => {
    mouse.x = (e.clientX / innerWidth) * 2 - 1;
    mouse.y = (e.clientY / innerHeight) * 2 - 1;
  });
  let scrollP = 0, targetP = 0;
  const readScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    targetP = max > 0 ? scrollY / max : 0;
    const bar = document.getElementById('progress');
    if (bar) bar.style.width = targetP * 100 + '%';
  };
  addEventListener('scroll', readScroll, { passive: true });
  readScroll();

  const clock = new THREE.Clock();
  let visible = true;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible) requestAnimationFrame(tick); });

  function tick() {
    if (!visible) return;
    const t = clock.getElapsedTime();
    readScroll();
    scrollP += (targetP - scrollP) * 0.06;

    if (desk) {
      const targetX = isMobile ? 0 : Math.sin(scrollP * Math.PI * 6 + 0.6) * 3.6 + 0.6;
      const targetY = isMobile ? (scrollY < innerHeight * 0.5 ? 2.7 : -0.4) : -1.6 + Math.sin(scrollP * Math.PI * 3) * 0.4;
      group.position.x += (targetX - group.position.x) * 0.05;
      group.position.y += (targetY - group.position.y) * 0.05;
      group.scale.setScalar(isMobile ? 0.55 : 0.98);
      group.rotation.y = -0.35 + Math.sin(t * 0.3) * 0.08 + scrollP * Math.PI * 4 + mouse.x * 0.45;
      group.rotation.x = 0.12 + mouse.y * 0.1;
      camera.position.set(0, 2.4, 9);
      camera.lookAt(0, 0.4, 0);
      desk.update(t);
    } else {
      camera.position.x += (mouse.x * 0.8 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, -6);
      floaters.forEach((m) => {
        const u = m.userData;
        m.rotation.x += 0.002 + u.s * 0.004;
        m.rotation.y += 0.003 + u.s * 0.004;
        m.position.y = u.y0 + Math.sin(t * u.s + u.ph) * 0.6 - scrollP * 3;
      });
    }
    stars.position.z = scrollP * 30;
    stars.rotation.z = t * 0.005;
    // renk teması: kaydırdıkça hafif renk kayması
    l1.color.setHSL(0.5 + scrollP * 0.2, 1, 0.6);
    l2.color.setHSL(0.88 - scrollP * 0.15, 1, 0.65);

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  tick();
}
