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

// 2. VASO DE CRISTAL CON AGUA

function crearVaso(x, z) {const vasoGrupo = new THREE.Group();
vasoGrupo.position.set(x,0,z);

    // CRISTAL
    const cristalGeo = new THREE.CylinderGeometry(1,0.8,3,32,1,true);
    const cristalMat = new THREE.MeshPhysicalMaterial({

            color: 0xffffff,

            transparent: true,

            opacity: 0.25,

            transmission: 2,

            roughness: 0.05,

            metalness: 0

        });


    const cristal = new THREE.Mesh(cristalGeo, cristalMat);
    cristal.position.y = 1.5;
    cristal.castShadow = true;
    vasoGrupo.add(cristal);

    // AGUA

    const aguaGeo = new THREE.CylinderGeometry(0.88,0.7,2.2,32);
    const aguaMat = new THREE.MeshPhysicalMaterial({

            color: 0x55aaff,

            transparent: true,

            opacity: 0.65,

            transmission: 0.2,

            roughness: 0.05

        });


    const agua = new THREE.Mesh(aguaGeo,aguaMat);
    agua.position.y = 1.15;
    vasoGrupo.add(agua);

    // BASE DEL VASO

    const baseGeo = new THREE.CylinderGeometry(0.85,0.85,0.12,32);
    const base = new THREE.Mesh(baseGeo,cristalMat);
    base.position.y = 0.08;
    vasoGrupo.add(base);
    scene.add(vasoGrupo);

}

    // Crear vaso

    crearVaso(0,0,0);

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




