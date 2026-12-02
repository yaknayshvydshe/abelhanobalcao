/**
 * design/3d/sneaker.js
 * Modelo 3D da Beeletronic feito só de código: nenhuma malha importada, nenhum
 * GLB. Serve para vitrine, teste de iluminação e base de variação.
 *
 * Regras da marca: preto #0a0a0b, off-white #edeae4, amarelo #fedd24. Um acento.
 */
import * as THREE from 'three';

const COLORS = {
  bg: 0x0a0a0b,
  panel: 0x121214,
  line: 0x26262a,
  ink: 0xedeae4,
  muted: 0x98958f,
  accent: 0xfedd24
};

const roundedRect = (width, height, radius) => {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
};

const sole = (width, height, depth, color, y) => {
  const geometry = new THREE.ExtrudeGeometry(roundedRect(width, height, height * 0.42), {
    depth,
    bevelEnabled: true,
    bevelSize: 0.06,
    bevelThickness: 0.04,
    bevelSegments: 3,
    curveSegments: 18
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: color === COLORS.accent ? 0.55 : 0.72,
    metalness: 0.02
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = y;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};

export const createSneaker = () => {
  const group = new THREE.Group();
  group.name = 'bee-sneaker';

  // Solado e entressola: duas camadas, o amarelo é o acento.
  group.add(sole(2.9, 1.02, 0.16, 0x08080a, 0.09));
  group.add(sole(2.82, 0.96, 0.22, COLORS.accent, 0.24));

  // Perfil lateral do cabedal: calcanhar alto, bico baixo. É o que faz ler
  // como tênis, e não como um domo.
  const profile = new THREE.Shape();
  profile.moveTo(-1.35, 0.34);
  profile.lineTo(-1.38, 0.72);
  profile.quadraticCurveTo(-1.36, 0.98, -1.12, 0.99);
  profile.lineTo(-0.55, 0.99);
  profile.quadraticCurveTo(-0.35, 0.96, -0.2, 0.86);
  profile.lineTo(0.45, 0.62);
  profile.quadraticCurveTo(1.0, 0.48, 1.36, 0.4);
  profile.quadraticCurveTo(1.44, 0.38, 1.42, 0.32);
  profile.lineTo(-1.35, 0.32);
  profile.closePath();

  const upperGeometry = new THREE.ExtrudeGeometry(profile, {
    depth: 0.86,
    bevelEnabled: true,
    bevelSize: 0.05,
    bevelThickness: 0.04,
    bevelSegments: 4,
    curveSegments: 16
  });
  upperGeometry.translate(0, 0, -0.43);
  upperGeometry.computeVertexNormals();

  const upperMaterial = new THREE.MeshStandardMaterial({
    color: COLORS.ink,
    roughness: 0.62,
    metalness: 0.02
  });
  const upper = new THREE.Mesh(upperGeometry, upperMaterial);
  upper.castShadow = true;
  upper.receiveShadow = true;
  group.add(upper);

  // Abertura do calcanhar: aro escuro no topo.
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.05, 10, 36),
    new THREE.MeshStandardMaterial({ color: COLORS.panel, roughness: 0.8 })
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.set(-0.82, 0.995, 0);
  collar.scale.set(1, 1, 0.62);
  collar.castShadow = true;
  group.add(collar);

  // Contraforte do calcanhar.
  const heel = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.42, 0.5),
    new THREE.MeshStandardMaterial({ color: COLORS.panel, roughness: 0.7 })
  );
  heel.position.set(-1.38, 0.68, 0);
  heel.castShadow = true;
  group.add(heel);

  // Língua.
  const tongue = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.06, 0.56),
    new THREE.MeshStandardMaterial({ color: COLORS.ink, roughness: 0.66 })
  );
  tongue.position.set(-0.3, 0.94, 0);
  tongue.rotation.z = -0.16;
  tongue.castShadow = true;
  group.add(tongue);

  // Cadarços: cilindros atravessados no peito do pé, seguindo a inclinação.
  const laceMaterial = new THREE.MeshStandardMaterial({ color: COLORS.bg, roughness: 0.9 });
  const lacePoints = [
    [-0.18, 0.86],
    [0.06, 0.79],
    [0.3, 0.72],
    [0.54, 0.65]
  ];
  for (const [x, y] of lacePoints) {
    const lace = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.7, 10), laceMaterial);
    lace.rotation.x = Math.PI / 2;
    lace.position.set(x, y, 0);
    lace.castShadow = true;
    group.add(lace);
  }

  // Faixa lateral amarela, o único acento além da entressola.
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 0.07, 0.02),
    new THREE.MeshStandardMaterial({ color: COLORS.accent, roughness: 0.5 })
  );
  stripe.position.set(0.0, 0.63, 0.47);
  stripe.rotation.z = -0.14;
  group.add(stripe);

  // Ilhoses.
  for (const [x, y] of lacePoints) {
    const eyelet = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.03, 12),
      new THREE.MeshStandardMaterial({ color: COLORS.muted, metalness: 0.65, roughness: 0.35 })
    );
    eyelet.position.set(x, y, 0.35);
    eyelet.rotation.x = Math.PI / 2;
    group.add(eyelet);
  }

  return group;
};

export const createStage = (canvas) => {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.bg);
  scene.fog = new THREE.Fog(COLORS.bg, 7, 14);

  const camera = new THREE.PerspectiveCamera(34, canvas.clientWidth / canvas.clientHeight, 0.1, 60);
  camera.position.set(3.4, 2.2, 3.8);
  camera.lookAt(0, 0.5, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x15151a, 1.15));

  const key = new THREE.DirectionalLight(0xffffff, 2.6);
  key.position.set(3.5, 5.5, 3);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 16;
  key.shadow.camera.left = -4;
  key.shadow.camera.right = 4;
  key.shadow.camera.top = 4;
  key.shadow.camera.bottom = -4;
  scene.add(key);

  const rim = new THREE.DirectionalLight(COLORS.accent, 1.4);
  rim.position.set(-3, 1.8, -3.5);
  scene.add(rim);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(4.4, 64),
    new THREE.MeshStandardMaterial({ color: COLORS.panel, roughness: 0.95 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const grid = new THREE.GridHelper(8.8, 22, COLORS.line, COLORS.line);
  grid.position.y = 0.002;
  scene.add(grid);

  const sneaker = createSneaker();
  sneaker.position.y = 0.02;
  scene.add(sneaker);

  return { renderer, scene, camera, sneaker };
};
