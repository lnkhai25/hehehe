import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 60;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 2);
scene.add(ambientLight);

const controls = new OrbitControls(camera, renderer.domElement);
controls.autoRotate = true;
controls.autoRotateSpeed = 0.3;

const heartShape = new THREE.Shape();
heartShape.moveTo(0, 0);
heartShape.bezierCurveTo(0, 0, 0, 1, 1, 1);
heartShape.bezierCurveTo(2, 1, 2, 0, 1, -1);
heartShape.bezierCurveTo(0, -2, -2, 0, 0, 0);
const heartGeometry = new THREE.ShapeGeometry(heartShape);
const heartMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const hearts = [];

for (let i = 0; i < 50; i++) {
  const h = new THREE.Mesh(heartGeometry, heartMaterial);
  h.scale.set(0.2, 0.2, 0.2);
  h.position.set((Math.random() - 0.5) * 100, Math.random() * 100, (Math.random() - 0.5) * 100);
  scene.add(h);
  hearts.push(h);
}

const fontLoader = new FontLoader();
const texts = [];
const phrases = [
  "I love you", "Bé iu ơi",
  "Phạm Bùi Hạnh Ngân❤️", "Ich liebe dich❤️"
];

fontLoader.load('/fonts/helvetiker_regular.typeface.json', (font) => {
  const material = new THREE.MeshStandardMaterial({
    color: 0x00ffff,
    emissive: 0x00ffff,
    transparent: true,
    opacity: 0.7
  });

  for (let i = 0; i < 100; i++) {
    const message = phrases[Math.floor(Math.random() * phrases.length)];
    const base = message.replace("❤️", "").trim();

    const geometry = new TextGeometry(base, {
      font: font,
      size: 1,
      height: 0.2
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set((Math.random() - 0.5) * 100, Math.random() * 100 + 20, (Math.random() - 0.5) * 100);
    scene.add(mesh);
    texts.push(mesh);

    // Nếu có ❤️ → thêm icon trái tim bên phải chữ
    if (message.includes("❤️")) {
      const heart = new THREE.Mesh(heartGeometry, heartMaterial);
      heart.scale.set(0.2, 0.2, 0.2);
      heart.position.set(mesh.position.x + base.length * 0.6, mesh.position.y, mesh.position.z);
      scene.add(heart);
      texts.push(heart);
    }
  }
});

// ✅ animate phải nằm ngoài fontLoader.load
function animate() {
  requestAnimationFrame(animate);
  texts.forEach(t => {
    t.position.y -= 0.2;
    if (t.position.y < -50) t.position.y = 50;
  });
  hearts.forEach(h => {
    h.position.y += 0.05;
    if (h.position.y > 50) h.position.y = -50;
  });
  controls.update();
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
