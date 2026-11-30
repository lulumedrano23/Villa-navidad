import * as THREE from 'three';
import { OrbitControls } from './OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xA9D6E5);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 3, 10);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//agregamos controles orbit
const controls=new OrbitControls(camera,renderer.domElement);

// Agregamos Grid para apoyo visual
const size = 20;
const divisions = 20;
const gridHelper = new THREE.GridHelper(size, divisions);
scene.add(gridHelper);

// Plano
const planeGeometry = new THREE.PlaneGeometry(20, 20);
const planeMaterial = new THREE.MeshBasicMaterial({color: 0x7FB069});
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2;
plane.position.y = 0;
scene.add(plane);

//Arbol
const logGeometry = new THREE.CylinderGeometry(0.5, 0.5, 1.5, 16);
const logMaterial = new THREE.MeshBasicMaterial({color: 0x8C5A2B});
const log = new THREE.Mesh(logGeometry, logMaterial);
log.position.y = 0.75;
scene.add(log);

const cone1Geometry = new THREE.ConeGeometry(1.8, 1.5, 16);
const cone1Material = new THREE.MeshBasicMaterial({color: 0x145a32});
const cone1 = new THREE.Mesh(cone1Geometry, cone1Material);
cone1.position.y = 2;
scene.add(cone1);

const cone2Geometry = new THREE.ConeGeometry(1.6, 1.5, 16);
const cone2Material = new THREE.MeshBasicMaterial({color: 0x1d864b});
const cone2 = new THREE.Mesh(cone2Geometry, cone2Material);
cone2.position.y = 3;
scene.add(cone2);

const cone3Geometry = new THREE.ConeGeometry(1.2, 1.5, 16);
const cone3Material = new THREE.MeshBasicMaterial({color: 0x4caf50});
const cone3 = new THREE.Mesh(cone3Geometry, cone3Material);
cone3.position.y = 4;
scene.add(cone3);

const cone4Geometry = new THREE.ConeGeometry(0.8, 1.5, 8);
const cone4Material = new THREE.MeshBasicMaterial({color: 0x76ff03});
const cone4 = new THREE.Mesh(cone4Geometry, cone4Material);
cone4.position.y = 5;
scene.add(cone4);
// Fin del pino







function animate()
{

    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);

}
animate();