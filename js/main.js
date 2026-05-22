import * as THREE from '../node_modules/three/build/three.module.js';
import { GUI } from '../node_modules/lil-gui/dist/lil-gui.esm.js';
import { OrbitControls } from '../node_modules/three/examples/jsm/controls/OrbitControls.js';
import { createCamera, updateCamera } from './camera.js';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000); // Black

// Camera
const camera = createCamera();

// Renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 10, 5);
scene.add(directionalLight);

// Ground plane
const planeGeometry = new THREE.PlaneGeometry(10, 10);
const planeMaterial = new THREE.MeshLambertMaterial({ color: 0x90EE90 }); // Light green
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2; // Rotate to horizontal
plane.position.y = -1; // Below the cube
scene.add(plane);

// Cube
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
const cubeMaterial = new THREE.MeshLambertMaterial({ color: 0xff0000 }); // Red
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.position.set(0, 0, 0); // At center, between plane
scene.add(cube);

// GUI for visual design
const gui = new GUI({ container: document.getElementById('gui-container') });

// Plane controls
const planeFolder = gui.addFolder('Ground Plane');
planeFolder.addColor({ color: 0x90EE90 }, 'color').onChange((value) => {
    plane.material.color.setHex(value);
});
planeFolder.add(plane.position, 'y', -5, 5, 0.1).name('Y Position');
planeFolder.add(plane.scale, 'x', 0.1, 20, 0.1).name('Width Scale');
planeFolder.add(plane.scale, 'y', 0.1, 20, 0.1).name('Height Scale');

// Cube controls
const cubeFolder = gui.addFolder('Cube');
cubeFolder.addColor({ color: 0xff0000 }, 'color').onChange((value) => {
    cube.material.color.setHex(value);
});
cubeFolder.add(cube.position, 'x', -5, 5, 0.1).name('X Position');
cubeFolder.add(cube.position, 'y', -5, 5, 0.1).name('Y Position');
cubeFolder.add(cube.position, 'z', -5, 5, 0.1).name('Z Position');
cubeFolder.add(cube.scale, 'x', 0.1, 5, 0.1).name('Width Scale');
cubeFolder.add(cube.scale, 'y', 0.1, 5, 0.1).name('Height Scale');
cubeFolder.add(cube.scale, 'z', 0.1, 5, 0.1).name('Depth Scale');

// Camera controls
const cameraFolder = gui.addFolder('Camera');
cameraFolder.add(camera.position, 'x', -20, 20, 0.1).name('X Position');
cameraFolder.add(camera.position, 'y', -20, 20, 0.1).name('Y Position');
cameraFolder.add(camera.position, 'z', -20, 20, 0.1).name('Z Position');

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    updateCamera(camera);
    renderer.render(scene, camera);
}
animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});