import * as THREE from 'three';
import { OrbitControls } from './OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xA9D6E5);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 3, 10);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;



//agregamos controles orbit
const controls=new OrbitControls(camera,renderer.domElement);

// Agregamos Grid para apoyo visual
const size = 20;
const divisions = 20;
const gridHelper = new THREE.GridHelper(size, divisions);
scene.add(gridHelper);

//luz
const luz = new THREE.DirectionalLight(0xffffff, 1);
luz.position.set(5, 10, 5);
luz.castShadow = true;
scene.add(luz);

// Plano
const planeGeometry = new THREE.PlaneGeometry(20, 20);
const planeMaterial = new THREE.MeshBasicMaterial({color: 0x7FB069});
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.receiveShadow = true;
plane.rotation.x = -Math.PI / 2;
plane.position.y = 0;
scene.add(plane);

//casa cubo
const logGeometry = new THREE.BoxGeometry(6.5,4,5);
const logMaterial = new THREE.MeshBasicMaterial({color: 0xFFC980});
const log = new THREE.Mesh(logGeometry, logMaterial);
log.castShadow = true;
log.position.y = 1.5;
scene.add(log);

//techo
const cone1Geometry = new THREE.ConeGeometry(5.2, 2, 4);
const cone1Material = new THREE.MeshBasicMaterial({color: 0xCF3A25});
const cone1 = new THREE.Mesh(cone1Geometry, cone1Material);
log.castShadow = true;
cone1.position.y = 4.4;
cone1.rotation.y = .8;
scene.add(cone1);

//puerta
const log2Geometry = new THREE.BoxGeometry(1.3,2,1);
const log2Material = new THREE.MeshBasicMaterial({color: 0x57251D});
const log2 = new THREE.Mesh(log2Geometry, log2Material);
log2.position.z =2.2;
log2.position.y= 1;
scene.add(log2);



//chimenea
const log3Geometry = new THREE.BoxGeometry(1,2.5,1);
const log3Material = new THREE.MeshBasicMaterial({color: 0x57251D});
const log3 = new THREE.Mesh(log3Geometry, log3Material);
log3.position.z =-1.8;
log3.position.y= 4.5;
log3.position.x= 2.5;
scene.add(log3);


// chimenea arriba

const log4Geometry = new THREE.BoxGeometry(1.5,.5,1.5);
const log4Material = new THREE.MeshBasicMaterial({color: 0x57251D});
const log4 = new THREE.Mesh(log4Geometry, log4Material);
log4.position.z =-1.8;
log4.position.y= 6;
log4.position.x= 2.5;
scene.add(log4);

//perilla
const log5Geometry = new THREE.SphereGeometry(.089,10,10);
const log5Material = new THREE.MeshBasicMaterial({color: 0xFAD489});
const log5 = new THREE.Mesh(log5Geometry, log5Material);
log5.position.z =2.79;
log5.position.y= .9;
log5.position.x= .5;
scene.add(log5);


function crearventana(x, z) {const ventana = new THREE.Group();
ventana.position.set(x,0,z);

//ventana
const log6Geometry = new THREE.BoxGeometry(1.5,1.5,1.5);
const log6Material = new THREE.MeshBasicMaterial({color: 0x8BB5D6});
const log6 = new THREE.Mesh(log6Geometry, log6Material);
log6.position.z =-1.1;
log6.position.y= 1.5;
log6.position.x= 2.7;
ventana.add(log6);
//marco
const log7Geometry = new THREE.BoxGeometry(0.29,1.7,0.18);
const log7Material = new THREE.MeshBasicMaterial({color: 0xE3DBC8});
const log7 = new THREE.Mesh(log7Geometry, log7Material);
log7.position.z =-1.1;
log7.position.y= 1.5;
log7.position.x= 3.4;
ventana.add(log7);
// marco 2
const log8Geometry = new THREE.BoxGeometry(0.29,1.7,0.18);
const log8Material = new THREE.MeshBasicMaterial({color: 0xE3DBC8});
const log8 = new THREE.Mesh(log8Geometry, log8Material);
log8.position.z =-1.1;
log8.position.y= 1.5;
log8.position.x= 3.4;
log8.rotation.x= 1.57;
ventana.add(log8);
scene.add(ventana);
ventana.rotation.y= 4.7;


}

crearventana(1,-0.7,1);
crearventana(-3,-0.7,1);









function animate()
{

    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);

}
animate();