/* ============================================================
   SS Control Security Services - Brushed Metal 3D Shield & Cyber Eye
   ============================================================ */

(function initHero3D() {
  const stage = document.getElementById('hero-3d-stage');
  const canvas = document.getElementById('hero-3d-canvas');
  const fallback = document.getElementById('hero-webgl-fallback');
  const statusLabel = document.getElementById('shield-status-label');

  if (!stage || !canvas) return;

  function showFallback() {
    canvas.classList.add('hidden');
    if (fallback) {
      fallback.classList.remove('hidden');
      fallback.classList.add('flex');
    }
    if (statusLabel) statusLabel.textContent = 'STANDBY VISUAL';
  }

  function isWebGLAvailable() {
    try {
      const testCanvas = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'))
      );
    } catch {
      return false;
    }
  }

  if (typeof window.THREE === 'undefined' || !isWebGLAvailable()) {
    showFallback();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    showFallback();
    return;
  }

  const isMobileViewport = () => window.innerWidth < 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileViewport() ? 1.5 : 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 7.5);

  // Studio Metallic Lighting (Top-Left Key + Gold/Red/Ice Rim)
  const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.75);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
  keyLight.position.set(-2.5, 4.2, 6.2);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.7);
  fillLight.position.set(4.0, -1.5, 4.0);
  scene.add(fillLight);

  const goldRimLight = new THREE.PointLight(0xf5b700, 2.4, 20);
  goldRimLight.position.set(3.8, 2.8, 3.6);
  scene.add(goldRimLight);

  const crimsonRimLight = new THREE.PointLight(0xef4444, 2.2, 18);
  crimsonRimLight.position.set(-4.0, -2.5, 3.4);
  scene.add(crimsonRimLight);

  // Root tactical assembly
  const coreGroup = new THREE.Group();
  scene.add(coreGroup);

  // ============================================================
  // 1. Brushed Dark Gunmetal Shield + Red Outer Rim + Gold Inner Bevel
  // ============================================================
  function createShieldShape(scale) {
    const s = new THREE.Shape();
    s.moveTo(0, 1.48 * scale);
    s.quadraticCurveTo(0.76 * scale, 1.44 * scale, 1.32 * scale, 1.08 * scale);
    s.lineTo(1.18 * scale, -0.18 * scale);
    s.quadraticCurveTo(0.88 * scale, -0.96 * scale, 0, -1.52 * scale);
    s.quadraticCurveTo(-0.88 * scale, -0.96 * scale, -1.18 * scale, -0.18 * scale);
    s.lineTo(-1.32 * scale, 1.08 * scale);
    s.quadraticCurveTo(-0.76 * scale, 1.44 * scale, 0, 1.48 * scale);
    return s;
  }

  function createBrushedMetalTexture() {
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    const grad = ctx.createRadialGradient(size * 0.45, size * 0.35, 30, size * 0.5, size * 0.5, size * 0.7);
    grad.addColorStop(0, '#363b47');
    grad.addColorStop(0.45, '#1e222b');
    grad.addColorStop(1, '#0e1117');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Fine radial brushed-steel streaks
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    for (let r = 20; r < size * 0.85; r += 3) {
      ctx.beginPath();
      ctx.arc(size * 0.5, size * 0.62, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  const brushedTex = createBrushedMetalTexture();

  // Dark Gunmetal Shield Base
  const shieldGeo = new THREE.ExtrudeGeometry(createShieldShape(1.0), {
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.038,
    bevelSize: 0.032,
    bevelSegments: 3,
  });
  shieldGeo.translate(0, 0, -0.09);

  const shieldMat = new THREE.MeshStandardMaterial({
    map: brushedTex,
    color: 0x2a2f3a,
    metalness: 0.82,
    roughness: 0.32,
  });
  coreGroup.add(new THREE.Mesh(shieldGeo, shieldMat));

  // Outer Metallic Red Rim Bevel
  const redOuterShape = createShieldShape(0.96);
  redOuterShape.holes.push(createShieldShape(0.885));
  const redBorderGeo = new THREE.ExtrudeGeometry(redOuterShape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  redBorderGeo.translate(0, 0, 0.105);

  const redBorderMat = new THREE.MeshStandardMaterial({
    color: 0xc81d2b,
    emissive: 0x7f1d1d,
    emissiveIntensity: 0.24,
    metalness: 0.62,
    roughness: 0.24,
  });
  coreGroup.add(new THREE.Mesh(redBorderGeo, redBorderMat));

  // Thin Gleaming Gold Inner Bevel (matching uploaded image)
  const goldTrimShape = createShieldShape(0.882);
  goldTrimShape.holes.push(createShieldShape(0.848));
  const goldTrimGeo = new THREE.ExtrudeGeometry(goldTrimShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  goldTrimGeo.translate(0, 0, 0.112);

  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xe5b94e,
    emissive: 0x854d0e,
    emissiveIntensity: 0.18,
    metalness: 0.9,
    roughness: 0.2,
  });
  coreGroup.add(new THREE.Mesh(goldTrimGeo, goldTrimMat));

  // Dark Chrome Outer Edge Line
  const shieldEdges = new THREE.EdgesGeometry(shieldGeo);
  coreGroup.add(
    new THREE.LineSegments(
      shieldEdges,
      new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 })
    )
  );

  // ============================================================
  // 2. Front Brushed Steel Face + Raised Silver Text + Eye Brackets
  // ============================================================
  function createShieldFaceTexture() {
    const w = 1024;
    const h = 1188;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    // Subtle radial brushed steel sheen on the front plate
    const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.35, 30, w * 0.5, h * 0.5, w * 0.55);
    bgGrad.addColorStop(0, 'rgba(65, 72, 86, 0.35)');
    bgGrad.addColorStop(0.55, 'rgba(22, 25, 33, 0.18)');
    bgGrad.addColorStop(1, 'rgba(10, 12, 17, 0.0)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    function drawArcedMetallicText(text, centerX, centerY, radius, startAngle, endAngle, font) {
      ctx.save();
      ctx.font = font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const chars = text.split('');
      const widths = chars.map((ch) => ctx.measureText(ch).width);
      const totalWidth = widths.reduce((a, b) => a + b, 0);
      const totalArc = endAngle - startAngle;
      let cursor = 0;

      chars.forEach((ch, idx) => {
        const charCenter = cursor + widths[idx] / 2;
        const t = totalWidth > 0 ? charCenter / totalWidth : 0.5;
        const angle = startAngle + t * totalArc;
        ctx.save();
        ctx.translate(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius);
        ctx.rotate(angle + Math.PI / 2);

        // Embossed shadow
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.fillText(ch, 2, 4);

        // Brushed metallic chrome gradient
        const tg = ctx.createLinearGradient(0, -34, 0, 34);
        tg.addColorStop(0, '#FFFFFF');
        tg.addColorStop(0.55, '#E2E8F0');
        tg.addColorStop(1, '#94A3B8');
        ctx.fillStyle = tg;
        ctx.fillText(ch, 0, 0);
        ctx.restore();
        cursor += widths[idx];
      });
      ctx.restore();
    }

    // Embossed Silver Typography matching reference image
    drawArcedMetallicText(
      'SS CONTROL',
      w / 2,
      h * 1.18,
      h * 0.94,
      -Math.PI / 2 - 0.21,
      -Math.PI / 2 + 0.21,
      '800 78px "Space Grotesk", Arial, sans-serif'
    );

    drawArcedMetallicText(
      'SECURITY SERVICES',
      w / 2,
      h * 1.18,
      h * 0.81,
      -Math.PI / 2 - 0.34,
      -Math.PI / 2 + 0.34,
      '700 62px "Space Grotesk", Arial, sans-serif'
    );

    // Beveled Crimson 4-Point Stars
    function drawMetallicStar(cx, cy, outerR, innerR) {
      ctx.save();
      const sg = ctx.createLinearGradient(cx - outerR, cy - outerR, cx + outerR, cy + outerR);
      sg.addColorStop(0, '#F87171');
      sg.addColorStop(0.5, '#DC2626');
      sg.addColorStop(1, '#7F1D1D');
      ctx.fillStyle = sg;
      ctx.shadowColor = 'rgba(0,0,0,0.75)';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4 - Math.PI / 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    const eyeX = w / 2;
    const eyeY = 742;

    drawMetallicStar(eyeX, 558, 34, 12);
    drawMetallicStar(eyeX, 945, 44, 15);

    // Double Silver-White Geometric Eye Brackets + Crimson Inner Almond
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Outer silver bracket arcs (left & right)
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(355, 650);
    ctx.lineTo(205, 738);
    ctx.lineTo(355, 836);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(w - 355, 650);
    ctx.lineTo(w - 205, 738);
    ctx.lineTo(w - 355, 836);
    ctx.stroke();

    // Secondary inner curved silver arcs
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(eyeX - 45, eyeY, 215, Math.PI * 0.78, Math.PI * 1.22);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(eyeX + 45, eyeY, 215, -Math.PI * 0.22, Math.PI * 0.22);
    ctx.stroke();

    // Inner Crimson Almond Wings flanking the Chrome Lens
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(eyeX - 210, eyeY);
    ctx.quadraticCurveTo(eyeX - 95, eyeY - 92, eyeX - 20, eyeY - 90);
    ctx.moveTo(eyeX - 210, eyeY);
    ctx.quadraticCurveTo(eyeX - 95, eyeY + 92, eyeX - 20, eyeY + 90);
    ctx.moveTo(eyeX + 210, eyeY);
    ctx.quadraticCurveTo(eyeX + 95, eyeY - 92, eyeX + 20, eyeY - 90);
    ctx.moveTo(eyeX + 210, eyeY);
    ctx.quadraticCurveTo(eyeX + 95, eyeY + 92, eyeX + 20, eyeY + 90);
    ctx.stroke();

    // Cut circular aperture window for the 3D Chrome Camera Lens
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, 138, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  const crestPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.38, 2.76),
    new THREE.MeshBasicMaterial({
      map: createShieldFaceTexture(),
      transparent: true,
      alphaTest: 0.03,
    })
  );
  crestPlane.position.set(0, 0.02, 0.145);
  coreGroup.add(crestPlane);

  // ============================================================
  // 3. 3D Chrome Camera-Lens Housing & Crimson Tracking Cyber-Eye
  // ============================================================
  const eyeSocketY = -0.34;

  // Dark optical well backing
  const opticalWell = new THREE.Mesh(
    new THREE.CircleGeometry(0.36, 40),
    new THREE.MeshBasicMaterial({ color: 0x05070b })
  );
  opticalWell.position.set(0, eyeSocketY, 0.125);
  coreGroup.add(opticalWell);

  // Outer Polished Chrome Lens Bezel Ring (Stationary on Shield)
  const chromeBezel = new THREE.Mesh(
    new THREE.TorusGeometry(0.34, 0.042, 20, 64),
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.94,
      roughness: 0.14,
    })
  );
  chromeBezel.position.set(0, eyeSocketY, 0.165);
  coreGroup.add(chromeBezel);

  // Inner Dark Gunmetal Step Ring
  const innerLensRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.295, 0.02, 16, 48),
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.25,
    })
  );
  innerLensRing.position.set(0, eyeSocketY, 0.175);
  coreGroup.add(innerLensRing);

  // Tracking Cyber-Eye Sphere Group (Rotates with Mouse & Drag!)
  const eyeballGroup = new THREE.Group();
  eyeballGroup.position.set(0, eyeSocketY, 0.06);
  coreGroup.add(eyeballGroup);

  // Glossy Dark Glass Optical Globe
  const scleraMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.285, 32, 24),
    new THREE.MeshStandardMaterial({
      color: 0x090b10,
      metalness: 0.7,
      roughness: 0.12,
    })
  );
  eyeballGroup.add(scleraMesh);

  // High-DPI Crimson Mechanical Iris & Aperture Texture
  function createCyberLensTexture() {
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const cx = size / 2;
    const cy = size / 2;

    // Dark base
    ctx.fillStyle = '#07090E';
    ctx.fillRect(0, 0, size, size);

    // Outer technical calibration ticks
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 208, cy + Math.sin(a) * 208);
      ctx.lineTo(cx + Math.cos(a) * 228, cy + Math.sin(a) * 228);
      ctx.stroke();
    }

    // Glowing Crimson Cyber-Iris Ring
    const irisGrad = ctx.createRadialGradient(cx, cy, 45, cx, cy, 200);
    irisGrad.addColorStop(0, '#450A0A');
    irisGrad.addColorStop(0.35, '#DC2626');
    irisGrad.addColorStop(0.68, '#EF4444');
    irisGrad.addColorStop(0.88, '#991B1B');
    irisGrad.addColorStop(1, '#18181B');
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 202, 0, Math.PI * 2);
    ctx.fill();

    // Radial Turbine / Aperture Iris Blades
    ctx.strokeStyle = 'rgba(15, 10, 12, 0.65)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 76, cy + Math.sin(a) * 76);
      ctx.lineTo(cx + Math.cos(a + 0.18) * 195, cy + Math.sin(a + 0.18) * 195);
      ctx.stroke();
    }

    // Inner bright crimson ring
    ctx.strokeStyle = '#FCA5A5';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 125, 0, Math.PI * 2);
    ctx.stroke();

    // Deep Optical Glass Pupil
    const pupilGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 78);
    pupilGrad.addColorStop(0, '#000000');
    pupilGrad.addColorStop(0.75, '#09090B');
    pupilGrad.addColorStop(1, '#450A0A');
    ctx.fillStyle = pupilGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx.fill();

    // Dual Glass Specular Reflection Arcs (top-left & bottom-right)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.beginPath();
    ctx.ellipse(cx - 42, cy - 42, 24, 13, -Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(248, 113, 113, 0.55)';
    ctx.beginPath();
    ctx.arc(cx + 32, cy + 32, 10, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  // Front Lens Cap pointed straight along +Z
  const lensGeo = new THREE.SphereGeometry(0.292, 32, 16, 0, Math.PI * 2, 0, 0.62);
  const lensMat = new THREE.MeshStandardMaterial({
    map: createCyberLensTexture(),
    emissive: 0xdc2626,
    emissiveIntensity: 0.42,
    roughness: 0.08,
    metalness: 0.35,
  });
  const lensCap = new THREE.Mesh(lensGeo, lensMat);
  lensCap.rotation.x = Math.PI / 2;
  eyeballGroup.add(lensCap);

  // ============================================================
  // 4. Crimson, Gold & Silver Metallic Orbital Rings + Glowing Orbs
  // ============================================================
  const ringConfigs = [
    { radius: 2.15, tube: 0.022, color: 0xef4444, nodeColor: 0xf87171, tiltX: 1.08, tiltY: 0.38, speed: 0.35 },
    { radius: 2.52, tube: 0.019, color: 0xe5b94e, nodeColor: 0xfde047, tiltX: -0.82, tiltY: 0.56, speed: -0.26 },
    { radius: 2.86, tube: 0.016, color: 0xe2e8f0, nodeColor: 0xffffff, tiltX: 0.48, tiltY: -0.92, speed: 0.19 },
  ];

  const orbitalRings = ringConfigs.map((cfg, idx) => {
    const ringPivot = new THREE.Group();
    ringPivot.rotation.set(cfg.tiltX, cfg.tiltY, idx * 0.42);

    const torusGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 14, 110);
    const torusMat = new THREE.MeshStandardMaterial({
      color: cfg.color,
      emissive: cfg.color,
      emissiveIntensity: 0.32,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
    ringPivot.add(new THREE.Mesh(torusGeo, torusMat));

    const nodeGeo = new THREE.SphereGeometry(0.068, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: cfg.nodeColor });
    const haloGeo = new THREE.SphereGeometry(0.115, 12, 12);
    const haloMat = new THREE.MeshBasicMaterial({
      color: cfg.color,
      transparent: true,
      opacity: 0.32,
    });

    for (let n = 0; n < 2; n++) {
      const angle = n * Math.PI + idx * 0.7;
      const x = Math.cos(angle) * cfg.radius;
      const y = Math.sin(angle) * cfg.radius;
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(x, y, 0);
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.set(x, y, 0);
      ringPivot.add(node, halo);
    }

    coreGroup.add(ringPivot);
    return { pivot: ringPivot, speed: cfg.speed };
  });

  // 5. CTA Hover Pulse Shockwave Ring
  const pulseGeo = new THREE.RingGeometry(1.5, 1.62, 64);
  const pulseMat = new THREE.MeshBasicMaterial({
    color: 0xe5b94e,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0,
  });
  const pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
  coreGroup.add(pulseRing);

  // 6. Glowing Particle Field (Gold & Crimson Sparks)
  const particleCount = isMobileViewport() ? 130 : 260;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const goldColor = new THREE.Color(0xf5b700);
  const redColor = new THREE.Color(0xef4444);

  for (let i = 0; i < particleCount; i++) {
    const r = 2.4 + Math.random() * 2.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    const c = Math.random() > 0.3 ? goldColor : redColor;
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleCloud = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({
      size: isMobileViewport() ? 0.052 : 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(particleCloud);

  // Sizing Handler
  function resizeScene() {
    const rect = stage.getBoundingClientRect();
    const width = Math.max(rect.width, 280);
    const height = Math.max(rect.height, 280);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileViewport() ? 1.5 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = width < 420 ? 8.6 : 7.5;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  resizeScene();
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(resizeScene);
    ro.observe(stage);
  } else {
    window.addEventListener('resize', resizeScene);
  }

  // ============================================================
  // 7. Mouse Parallax + Drag Shield + Cyber-Eye Tracking
  // ============================================================
  let targetParallaxX = 0;
  let targetParallaxY = 0;
  let dragRotX = 0;
  let dragRotY = 0;

  let eyeTargetX = 0;
  let eyeTargetY = 0;
  let dragEyeX = 0;
  let dragEyeY = 0;

  let isDragging = false;
  let prevPointer = { x: 0, y: 0 };

  let pulseProgress = 0;
  let isPulsing = false;
  let ctaHoverActive = false;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  window.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - prevPointer.x;
      const dy = e.clientY - prevPointer.y;
      prevPointer = { x: e.clientX, y: e.clientY };

      dragRotY += dx * 0.0065;
      dragRotX = clamp(dragRotX + dy * 0.0055, -0.55, 0.55);

      dragEyeY = clamp(dragEyeY + dx * 0.012, -0.5, 0.5);
      dragEyeX = clamp(dragEyeX + dy * 0.01, -0.34, 0.34);
      return;
    }

    if (e.pointerType === 'mouse') {
      const rect = stage.getBoundingClientRect();
      const stageCenterX = rect.left + rect.width / 2;
      const stageCenterY = rect.top + rect.height / 2;

      const normX = clamp((e.clientX - stageCenterX) / (window.innerWidth * 0.45), -1, 1);
      const normY = clamp((e.clientY - stageCenterY) / (window.innerHeight * 0.45), -1, 1);

      targetParallaxY = normX * 0.24;
      targetParallaxX = normY * 0.18;

      eyeTargetY = clamp(normX * 0.46, -0.48, 0.48);
      eyeTargetX = clamp(normY * 0.34, -0.34, 0.34);
    }
  });

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevPointer = { x: e.clientX, y: e.clientY };
    if (statusLabel) statusLabel.textContent = 'EYE TRACKING // DRAG';
  });

  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    if (statusLabel && !ctaHoverActive) statusLabel.textContent = 'LOCKED';
  });

  function triggerShieldPulse() {
    isPulsing = true;
    pulseProgress = 0;
    ctaHoverActive = true;
    if (statusLabel) statusLabel.textContent = 'PULSE ENGAGED';
  }

  function releaseShieldPulse() {
    ctaHoverActive = false;
    if (statusLabel && !isDragging) statusLabel.textContent = 'LOCKED';
  }

  document.querySelectorAll('[data-shield-pulse="true"]').forEach((btn) => {
    btn.addEventListener('mouseenter', triggerShieldPulse);
    btn.addEventListener('focus', triggerShieldPulse);
    btn.addEventListener('mouseleave', releaseShieldPulse);
    btn.addEventListener('blur', releaseShieldPulse);
  });

  let isHeroVisible = true;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(stage);
  }

  const clock = new THREE.Clock();
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animate() {
    requestAnimationFrame(animate);
    if (!isHeroVisible) return;

    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    const speedMult = (ctaHoverActive ? 2.1 : 1) * (prefersReducedMotion ? 0.25 : 1);

    if (!isDragging) {
      dragRotX *= 0.96;
      dragRotY *= 0.985;
      dragEyeX *= 0.92;
      dragEyeY *= 0.92;
    }

    const idleSwayY = Math.sin(elapsed * 0.85) * 0.09;
    const idleSwayX = Math.cos(elapsed * 0.65) * 0.045;

    coreGroup.rotation.x += (targetParallaxX + dragRotX + idleSwayX - coreGroup.rotation.x) * 0.09;
    coreGroup.rotation.y += (targetParallaxY + dragRotY + idleSwayY - coreGroup.rotation.y) * 0.09;

    const desiredEyeY = clamp(isDragging ? dragEyeY : eyeTargetY + dragEyeY, -0.5, 0.5);
    const desiredEyeX = clamp(isDragging ? dragEyeX : eyeTargetX + dragEyeX, -0.34, 0.34);

    eyeballGroup.rotation.y += (desiredEyeY - eyeballGroup.rotation.y) * 0.16;
    eyeballGroup.rotation.x += (desiredEyeX - eyeballGroup.rotation.x) * 0.16;

    orbitalRings.forEach((ring) => {
      ring.pivot.rotation.z += delta * ring.speed * speedMult;
    });

    particleCloud.rotation.y += delta * 0.05 * speedMult;
    particleCloud.rotation.x = Math.sin(elapsed * 0.2) * 0.07;

    const targetIrisGlow = ctaHoverActive || isDragging ? 0.88 : 0.42 + Math.sin(elapsed * 2.2) * 0.08;
    lensMat.emissiveIntensity += (targetIrisGlow - lensMat.emissiveIntensity) * 0.14;
    redBorderMat.emissiveIntensity += ((ctaHoverActive ? 0.6 : 0.24) - redBorderMat.emissiveIntensity) * 0.12;

    if (isPulsing) {
      pulseProgress += delta * 1.45;
      const scale = 1 + pulseProgress * 1.35;
      pulseRing.scale.set(scale, scale, 1);
      pulseMat.opacity = Math.max(0, (1 - pulseProgress) * 0.85);
      if (pulseProgress >= 1) {
        if (ctaHoverActive) {
          pulseProgress = 0;
        } else {
          isPulsing = false;
          pulseMat.opacity = 0;
        }
      }
    }

    renderer.render(scene, camera);
  }

  animate();
})();
