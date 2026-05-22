import * as THREE from '../node_modules/three/build/three.module.js';

export function createCamera() {
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(5, 5, 5);
    camera.lookAt(0, 0, 0); // Look at the center where the cube will be
    return camera;
}

export function updateCamera(camera, controls) {
    // If using OrbitControls, update here
    if (controls) {
        controls.update();
    }
}