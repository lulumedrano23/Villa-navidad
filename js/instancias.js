import * as THREE from 'three';
import { OrbitControls } from './OrbitControls.js';
import { crearTamal } from './modelos/tamalmodelo.js';
import { crearVaso } from './modelos/vasomodelo.js';
import { crearVeladora} from './modelos/veladoramodelo.js';
import { crearPapelPicado } from './modelos/pacuamodelo.js';
import { crearpape } from './modelos/papemodelo.js';



// ESCENA

const scene = new THREE.Scene();

scene.background =
    new THREE.Color(0x202020);



// CÁMARA


const camera = new THREE.PerspectiveCamera(45,window.innerWidth /window.innerHeight,0.1,100);
camera.position.set(10,7,14);



// RENDERER
 

const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));


// Activar sombras
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;


// Color correcto

renderer.outputColorSpace =
    THREE.SRGBColorSpace;


document.body.appendChild(
    renderer.domElement);




// CONTROLES

const controls =
    new OrbitControls(camera,renderer.domElement);


controls.enableDamping = true;

controls.dampingFactor = 0.05;


// Distancia mínima

controls.minDistance = 5;


// Distancia máxima

controls.maxDistance = 30;


// Punto hacia donde mira la cámara

controls.target.set(0,2.2,0);



// LUCES

// Luz ambiental

const ambientLight = new THREE.AmbientLight(0xffffff,.1);
    scene.add(ambientLight);


const directionalLight = new THREE.DirectionalLight(0xffffff,1);
directionalLight.position.set(3,10,5);
directionalLight.castShadow = true;


// Calidad de las sombras

directionalLight.shadow.mapSize.width = 2048;

directionalLight.shadow.mapSize.height = 2048;
scene.add(directionalLight);

// PISO
const floorGeometry = new THREE.PlaneGeometry(25,25);
const floorMaterial = new THREE.MeshStandardMaterial({color: 0x555555,roughness: 0.8});
const floor = new THREE.Mesh(floorGeometry,floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// FUNCIÓN PARA MATERIALES

function crearMaterial(color) {

    return new THREE.MeshStandardMaterial({color: color,roughness: 0.7,metalness: 0});
}

//tamal
const tamal1 = crearTamal();
tamal1.position.set(0, 0.5, 2);
scene.add(tamal1);

const tamal2 = crearTamal();
tamal2.position.set(4, 0.5, 0);
scene.add(tamal2);

const tamal3 = crearTamal();
tamal3.position.set(-4, 0.5, 0);
scene.add(tamal3);

const tamal4 = crearTamal();
tamal4.position.set(-2, 0.5, 0);
tamal4.rotation.y = Math.PI / 2;
scene.add(tamal4);

const tamal5 = crearTamal();
tamal5.position.set(2, 0.5, 0);
tamal5.rotation.y = Math.PI / 2;
scene.add(tamal5);

const tamal6 = crearTamal();
tamal6.position.set(0, 0.5, -2);
scene.add(tamal6);


const tamal7 = crearTamal();
tamal7.position.set(0, 0.5, 10);
scene.add(tamal7);

//vaso de agua

const vaso1 = crearVaso();
vaso1.position.set(7, 0, 0);
scene.add(vaso1);

const vaso2 = crearVaso();
vaso2.position.set(-7, 0, 0);
scene.add(vaso2);

const vaso3 = crearVaso();
vaso3.position.set(7, 0, -4);
scene.add(vaso3);

const vaso4 = crearVaso();
vaso4.position.set(-7, 0, -4);
scene.add(vaso4);

const vaso5 = crearVaso();
vaso5.position.set(-7, 0, -6);
scene.add(vaso5);

const vaso6 = crearVaso();
vaso6.position.set(7, 0, -6);
scene.add(vaso6);

const vaso7 = crearVaso();
vaso7.position.set(0, 0, -6);
scene.add(vaso7)


//veladora
const vela1 = crearVeladora();
vela1.position.set(-3.5, 0, 5);
scene.add(vela1);

const vela2 = crearVeladora();
vela2.position.set(3.5, 0, 5);
scene.add(vela2);

const vela3 = crearVeladora();
vela3.position.set(0, 0, 8);
scene.add(vela3);

const vela4 = crearVeladora();
vela4.position.set(-5.5, 0, 5);
scene.add(vela4);

const vela5 = crearVeladora();
vela5.position.set(5.5, 0, 5);
scene.add(vela5);

const vela6 = crearVeladora();
vela6.position.set(1, 0, 5);
scene.add(vela6);
const vela7 = crearVeladora();
vela7.position.set(-1, 0, 5);
scene.add(vela7);

//papelcuadrado

const papel1 = crearPapelPicado();
papel1.position.set(0, 7, 0);
scene.add(papel1);

const papel2 = crearPapelPicado();
papel2.position.set(4, 7, 0);
scene.add(papel2);

const papel3 = crearPapelPicado();
papel3.position.set(-4, 7, 0);
scene.add(papel3);

const papel4 = crearPapelPicado();
papel4.position.set(-8, 7, 0);
scene.add(papel4);

const papel5 = crearPapelPicado();
papel5.position.set(8, 7, 0);
scene.add(papel5);

const papel6 = crearPapelPicado();
papel6.position.set(12, 7, 0);
scene.add(papel6);

const papel7 = crearPapelPicado();
papel7.position.set(-12, 7, 0);
scene.add(papel7);

//pape normal

const papelito1 = crearpape();
papelito1.position.set(0,0, 9.5);
papelito1.rotation.x = Math.PI / 2;
papelito1.rotation.z = Math.PI / 1;
papelito1.scale.set(2, 2.5, 2);
scene.add(papelito1);

const papelito2 = crearpape();
papelito2.position.set(5,0, 9);
papelito2.rotation.x = Math.PI / 2;
papelito2.rotation.z = Math.PI / 1;
papelito2.scale.set(2, 2, 2);
scene.add(papelito2);

const papelito3 = crearpape();
papelito3.position.set(-5,0, 9);
papelito3.rotation.x = Math.PI / 2;
papelito3.rotation.z = Math.PI / 1;
papelito3.scale.set(2, 2, 2);
scene.add(papelito3);

const papelito4 = crearpape();
papelito4.position.set(10,0, 0);
papelito4.rotation.x = Math.PI / 2;
papelito4.rotation.z = Math.PI / 2;
papelito4.scale.set(2, 2, 2);
scene.add(papelito4);

const papelito5 = crearpape();
papelito5.position.set(10,0,-5);
papelito5.rotation.x = Math.PI / 2;
papelito5.rotation.z = Math.PI / 2;
papelito5.scale.set(2, 2, 2);
scene.add(papelito5);


const papelito6 = crearpape();
papelito6.position.set(10,0,5);
papelito6.rotation.x = Math.PI / 2;
papelito6.rotation.z = Math.PI / 2;
papelito6.scale.set(2, 2, 2);
scene.add(papelito6);
///
const papelito7 = crearpape();
papelito7.position.set(-10,0, 0);
papelito7.rotation.x = Math.PI / 2;
papelito7.rotation.z = Math.PI / -2;
papelito7.scale.set(2, 2, 2);
scene.add(papelito7);

const papelito8 = crearpape();
papelito8.position.set(-10,0,-5);
papelito8.rotation.x = Math.PI / 2;
papelito8.rotation.z = Math.PI / -2;
papelito8.scale.set(2, 2, 2);
scene.add(papelito8);


const papelito9 = crearpape();
papelito9.position.set(-10,0,5);
papelito9.rotation.x = Math.PI / 2;
papelito9.rotation.z = Math.PI / -2;
papelito9.scale.set(2, 2, 2);
scene.add(papelito9);








function animate() {


    requestAnimationFrame(animate);
    controls.update();
    renderer.render( scene,camera);
}

animate();

window.addEventListener('resize',() => {camera.aspect =window.innerWidth /window.innerHeight;
camera.updateProjectionMatrix();
renderer.setSize(
window.innerWidth,
window.innerHeight
);

}
);