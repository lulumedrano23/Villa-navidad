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

// 1. VELADORA

function crearVeladora(x, z) {const veladora = new THREE.Group();
veladora.position.set(x,0,z);

    // VASO DE LA VELADORA

    const vasoGeo = new THREE.CylinderGeometry(1,1,2,32);
    const vasoMat =new THREE.MeshPhysicalMaterial({

            color: 0xffffff,

            transparent: true,

            opacity: 0.35,

            roughness: 0.1,

            transmission: 0.3,

            thickness: 0.1

        });

    const vaso = new THREE.Mesh( vasoGeo, vasoMat);
    vaso.position.y = 1;
    vaso.castShadow = true;
    vaso.receiveShadow = true;
    veladora.add(vaso);

    // CERA
    const ceraGeo = new THREE.CylinderGeometry(0.85,0.85,1.6,32);
    const ceraMat = crearMaterial(0xfff3c4);
    const cera = new THREE.Mesh(ceraGeo,ceraMat);
    cera.position.y = 1.05;
    cera.castShadow = true;
    veladora.add(cera);

    // MECHA
    const mechaGeo = new THREE.CylinderGeometry(0.07,0.07,0.5,12);
    const mechaMat = crearMaterial(0x222222);
    const mecha = new THREE.Mesh(mechaGeo,mechaMat);
    mecha.position.y = 2.1;
    veladora.add(mecha);

    // LLAMA
    const llamaGeo = new THREE.SphereGeometry(0.35,16,16);
    const llamaMat = new THREE.MeshBasicMaterial({color: 0xffaa00});
    const llama = new THREE.Mesh(llamaGeo,llamaMat);
    llama.scale.set(0.7,1.5,0.7);
    llama.position.y = 2.65;
    veladora.add(llama);

    // LUZ DE LA LLAMA POR SI ACASO
    const fireLight = new THREE.PointLight(0xffaa33,8,5);
    fireLight.position.set(0,4.5,0);
    veladora.add(fireLight);
    scene.add(veladora);
}

    // Crear veladora
    crearVeladora(-3.5,0);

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