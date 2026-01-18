import { OrbitControls } from "three/examples/jsm/Addons.js";
import "./style.css"
import * as THREE from "three"
import * as lil from "lil-gui"

// GUI
const gui = new lil.GUI();

// Canvas Selection
const canvas = document.querySelector("canvas")!
// Scene 
const scean = new THREE.Scene();

// Mesh
const box = new THREE.Mesh(
    new THREE.BoxGeometry(),
    new THREE.MeshNormalMaterial()
)

scean.add(box);

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight);
camera.position.z = 5;
scean.add(camera);

// controls
const control = new OrbitControls(camera, canvas);
control.enableDamping = true;

// Renderer
const render = new THREE.WebGLRenderer({
    antialias: true,
    canvas
});
render.setSize(window.innerWidth, window.innerHeight);
render.setPixelRatio(Math.min(3, window.devicePixelRatio))

// Animation Function
function animate() {
    render.render(scean, camera);
    control.update();
    requestAnimationFrame(animate);
}
animate();

// Resize Event
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix()
    render.setSize(window.innerWidth, window.innerHeight);
});
