import * as THREE from 'three';

const CODE = [
  'const yunus = {',
  '  ad: "Yunus Emre Coşkun",',
  '  rol: "Bilgisayar Mühendisi",',
  '  okul: "FSMVÜ",',
  '  yetenekler: ["Python", "C++", "JS"],',
  '};',
  '',
  'function build(fikir) {',
  '  const plan = tasarla(fikir);',
  '  const kod = yaz(plan);',
  '  return test(kod) ? deploy(kod) : debug(kod);',
  '}',
  '',
  'while (ogreniyor) {',
  '  build(yeniFikir());',
  '  kahve.ic();',
  '}',
];
const COLORS = ['#7cf7ff', '#b58cff', '#ff7ad9', '#9dffb0', '#ffd479'];

function makeScreen() {
  const cv = document.createElement('canvas');
  cv.width = 1024; cv.height = 600;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  let chars = 0, last = 0;
  const total = CODE.join('\n').length;

  function draw() {
    ctx.fillStyle = '#0b1020';
    ctx.fillRect(0, 0, 1024, 600);
    ctx.fillStyle = '#141a33';
    ctx.fillRect(0, 0, 1024, 44);
    ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(28 + i * 26, 22, 8, 0, 6.28); ctx.fill();
    });
    ctx.fillStyle = '#8b93b8'; ctx.font = '20px monospace'; ctx.fillText('portfolyo.js — yunus', 380, 29);
    ctx.font = 'bold 30px monospace';
    let left = chars, y = 84, line = 0;
    for (const text of CODE) {
      const shown = text.slice(0, Math.max(0, left));
      ctx.fillStyle = '#4a527a'; ctx.fillText(String(line + 1).padStart(2, ' '), 20, y);
      ctx.fillStyle = COLORS[line % COLORS.length];
      ctx.fillText(shown, 70, y);
      left -= text.length + 1; y += 31; line++;
      if (left < 0) break;
    }
    if (Math.floor(performance.now() / 500) % 2) {
      ctx.fillStyle = '#7cf7ff'; ctx.fillRect(70 + 18 * (CODE[Math.min(line, CODE.length - 1)].slice(0, Math.max(0, left + CODE[Math.min(line, CODE.length - 1)].length + 1)).length), y - 50, 14, 32);
    }
    tex.needsUpdate = true;
  }
  draw();
  return {
    tex,
    update(t) {
      if (t - last > 0.04) {
        last = t;
        chars += 2;
        if (chars > total + 30) chars = 0;
        draw();
      }
    },
  };
}

export function buildDesk() {
  const g = new THREE.Group();
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b2040, roughness: 0.55, metalness: 0.4 });
  const darker = new THREE.MeshStandardMaterial({ color: 0x0d1024, roughness: 0.5, metalness: 0.6 });
  const box = (w, h, d, mat, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); g.add(m); return m;
  };

  // Masa + bacaklar + LED şerit
  box(9, 0.22, 3.8, dark, 0, 0, 0);
  box(0.25, 2.4, 3.2, darker, -4.1, -1.3, 0);
  box(0.25, 2.4, 3.2, darker, 4.1, -1.3, 0);
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x7cf7ff });
  const led = box(9.02, 0.05, 0.05, ledMat, 0, -0.05, 1.92);
  const led2 = box(0.05, 0.05, 3.82, ledMat, -4.51, -0.05, 0);
  const led3 = box(0.05, 0.05, 3.82, ledMat, 4.51, -0.05, 0);
  const leds = [led, led2, led3];

  // Mousepad
  box(3.2, 0.02, 1.3, new THREE.MeshStandardMaterial({ color: 0x0a0c1c, roughness: 0.9 }), 0.4, 0.12, 1.05);

  // Monitör
  const screen = makeScreen();
  box(4.2, 2.4, 0.12, darker, 0, 1.75, -0.6);
  const scr = new THREE.Mesh(
    new THREE.PlaneGeometry(4.0, 2.2),
    new THREE.MeshBasicMaterial({ map: screen.tex, toneMapped: false })
  );
  scr.position.set(0, 1.75, -0.535);
  g.add(scr);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.8, 12), darker);
  neck.position.set(0, 0.5, -0.65); g.add(neck);
  box(1.3, 0.05, 0.7, darker, 0, 0.14, -0.6);

  // Hoparlörler
  const rgbRings = [];
  [-2.6, 2.6].forEach((x) => {
    box(0.6, 1.1, 0.6, dark, x, 0.66, -0.5);
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 8, 32), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    r.position.set(x, 0.75, -0.19); g.add(r); rgbRings.push(r);
  });

  // Bilgisayar kasası + RGB fanlar
  box(1.3, 2.6, 2.4, darker, 3.2, 1.31, 0.1);
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 2.3),
    new THREE.MeshBasicMaterial({ color: 0x141a3a, transparent: true, opacity: 0.85 })
  );
  glass.rotation.y = -Math.PI / 2; glass.position.set(2.54, 1.31, 0.1); g.add(glass);
  const fans = [];
  [0.75, 1.9].forEach((y) => {
    const fan = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 10, 40), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    fan.add(ring);
    for (let i = 0; i < 7; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.01), new THREE.MeshBasicMaterial({ color: 0x0d1024 }));
      blade.position.set(0.18, 0, 0); blade.rotation.z = 0.5;
      const holder = new THREE.Group(); holder.rotation.z = (i / 7) * Math.PI * 2; holder.add(blade); fan.add(holder);
    }
    fan.rotation.y = Math.PI / 2;
    fan.position.set(2.53, y - 0.0 + 0.0, 0.1);
    fan.position.y = y;
    g.add(fan); fans.push({ fan, ring });
  });

  // RGB klavye (instanced tuşlar)
  const rows = 5, cols = 15;
  const keyGeo = new THREE.BoxGeometry(0.11, 0.05, 0.11);
  const keys = new THREE.InstancedMesh(keyGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), rows * cols);
  const dummy = new THREE.Object3D();
  box(2.3, 0.06, 0.85, darker, -0.5, 0.17, 1.15);
  let n = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    dummy.position.set(-1.5 + c * 0.14, 0.23, 0.92 + r * 0.14);
    dummy.updateMatrix(); keys.setMatrixAt(n++, dummy.matrix);
  }
  keys.position.set(0, 0, 0);
  g.add(keys);
  const kc = new THREE.Color();

  // Mouse
  const mouse = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), darker);
  mouse.scale.set(0.8, 0.5, 1.3); mouse.position.set(1.2, 0.2, 1.2); g.add(mouse);
  const mouseGlow = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.012, 6, 20), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  mouseGlow.rotation.x = Math.PI / 2; mouseGlow.position.set(1.2, 0.13, 1.2); g.add(mouseGlow);

  // Kupa
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.32, 20), new THREE.MeshStandardMaterial({ color: 0xff7ad9, roughness: 0.4 }));
  mug.position.set(-2.9, 0.27, 1.2); g.add(mug);

  // Masa üstü ışık
  const glow = new THREE.PointLight(0x7cf7ff, 12, 9); glow.position.set(0, 2.2, 1.5); g.add(glow);

  const c = new THREE.Color();
  function update(t) {
    screen.update(t);
    c.setHSL((t * 0.12) % 1, 0.9, 0.6);
    leds.forEach((l) => l.material.color.copy(c));
    glow.color.copy(c);
    rgbRings.forEach((r, i) => r.material.color.setHSL((t * 0.3 + i * 0.5) % 1, 1, 0.6));
    mouseGlow.material.color.setHSL((t * 0.3) % 1, 1, 0.6);
    fans.forEach((f, i) => {
      f.fan.children.forEach((ch) => { if (ch !== f.ring) ch.rotation.z += 0.0; });
      f.ring.material.color.setHSL((t * 0.25 + i * 0.3) % 1, 1, 0.6);
      f.fan.children.slice(1).forEach((h) => { h.rotation.z += 0.08; });
    });
    for (let i = 0; i < rows * cols; i++) {
      const col = i % cols, row = (i / cols) | 0;
      kc.setHSL((t * 0.25 + col * 0.05 + row * 0.03) % 1, 1, 0.55);
      keys.setColorAt(i, kc);
    }
    keys.instanceColor.needsUpdate = true;
  }
  return { group: g, update };
}
