import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);


// Create a geometry and material then combine them into a mesh
const geometry = new THREE.SphereGeometry(20, 20, 20, 20);
const material = new THREE.MeshBasicMaterial({ color: "purple", wireframe: true });
const sphere = new THREE.Mesh(geometry, material);

// Add the sphere to the scene
scene.add(sphere);

camera.position.z = 5;


// Create a renderer and attach it to our document
const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({canvas});
renderer.setSize(window.innerWidth, window.innerHeight);

// Responsiveness
window.addEventListener("resize", () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
});


const controls = new OrbitControls( camera, renderer.domElement );
controls.enableDamping = true;
controls.autoRotateSpeed = 800.0;
controls.enableZoom = true;
controls.dampingFactor = 0.01;


// Create a function to animate our scene
function animate() {
    window.requestAnimationFrame(animate);
   
    // Rotate the cube for some basic animations
    // sphere.rotation.x += 0.01;
    // sphere.rotation.y += 0.01;

    controls.update();

    // Render the scene from the perspective of the camera
    renderer.render(scene, camera);
}


// Run the animation function for the first time to kick things off
animate();
