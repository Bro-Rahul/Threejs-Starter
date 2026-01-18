import { OrbitControls } from "three/examples/jsm/Addons.js";
import "./style.css"
import * as THREE from "three"

const canvas = document.querySelector("canvas")!

const scean = new THREE.Scene();

const mesh = new THREE.Mesh(
  new THREE.BoxGeometry(),
  new THREE.MeshBasicMaterial({
    color: "red"
  })
)

scean.add(mesh);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight);
camera.position.z = 5;
scean.add(camera);

const control = new OrbitControls(camera, canvas);
control.enableDamping = true;

const render = new THREE.WebGLRenderer({
  antialias: true,
  canvas
});
render.setSize(window.innerWidth, window.innerHeight);
render.setPixelRatio(Math.min(3, window.devicePixelRatio))

function animate() {
  render.render(scean, camera);
  control.update();
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix()
  render.setSize(window.innerWidth, window.innerHeight);
});