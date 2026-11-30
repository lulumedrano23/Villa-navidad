import * as THREE from 'three';
import { OrbitControls } from './OrbitControls.js';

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

const ambientLight = new THREE.AmbientLight(0xffffff,.5);
    scene.add(ambientLight);


const directionalLight = new THREE.DirectionalLight(0xffffff,1.8);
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


//papel picado cuadradio
const geometria = new THREE.PlaneGeometry(4, 2.25);

const material = new THREE.MeshBasicMaterial({ color: 0x000000,side: THREE.DoubleSide});
const rectangulo = new THREE.Mesh(geometria, material);
rectangulo.position.set(0, 2, 0);
scene.add(rectangulo);

//  cargar la imagen
const cargador = new THREE.TextureLoader();

cargador.load(
    'js/papel rosa.png',
    function(textura) {material.map = textura;
    material.color.set(0xffffff);
    material.needsUpdate = true;}

    

);


// ANIMACIÓN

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
