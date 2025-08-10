
const canvas = document.getElementById('bg');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);


const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x031026, 0.0012);
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 60;


const hemi = new THREE.HemisphereLight(0x99c2ff, 0x101426, 0.9);
scene.add(hemi);
const dir = new THREE.DirectionalLight(0xffffff, 0.6);
dir.position.set(10, 20, 10);
scene.add(dir);

const geom = new THREE.IcosahedronGeometry(14, 3);
const mat = new THREE.MeshStandardMaterial({
  color: 0x6c7cff, transparent: true, opacity: 0.5,
  roughness: 0.12, metalness: 0.8, emissive: 0x14223a, emissiveIntensity: 0.12
});
const icos = new THREE.Mesh(geom, mat);
icos.rotation.x = 0.6;
icos.rotation.y = 0.8;
scene.add(icos);


const pGeo = new THREE.BufferGeometry();
const pCount = 6000;
const positions = new Float32Array(pCount * 3);
for (let i = 0; i < pCount; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 500;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 600;
}
pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const pMat = new THREE.PointsMaterial({ color: 0xa6d4ff, size: 0.6, transparent: true, opacity: 0.5 });
const points = new THREE.Points(pGeo, pMat);
scene.add(points);


let t = 0;
function animate() {
  t += 0.006;
  icos.rotation.y += 0.004;
  icos.rotation.x += 0.002;
  points.rotation.y = t * 0.02;
  points.position.x = Math.sin(t) * 2;
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});


document.addEventListener('DOMContentLoaded', () => {
 
  gsap.to('#internships', { innerText: 3, duration: 1.1, snap: { innerText: 1 } }); // 3 internships
gsap.to('#projects', { innerText: 3, duration: 1.4, snap: { innerText: 1 }, delay: 0.15 }); // 3 projects
gsap.to('#certs', { innerText: 18, duration: 1.6, snap: { innerText: 1 }, delay: 0.35 }); // 18 certs
 

  
  document.getElementById('year').textContent = new Date().getFullYear();


  document.querySelectorAll('[data-tilt]').forEach(el => {
    VanillaTilt.init(el, { max: parseInt(el.dataset.tiltMax) || 8, speed: 500, glare: true, "max-glare": 0.15 });
  });

  
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});


function submitForm(e) {
  e.preventDefault();
  const name = document.getElementById('name').value || 'Friend';
  gsap.fromTo('.card', { y: 0 }, { y: -6, duration: 0.12, yoyo: true, repeat: 1 });
  alert(`Thanks ${name}! Message received — I'll contact you soon.`);
  document.getElementById('contactForm').reset();
  return false;
}
