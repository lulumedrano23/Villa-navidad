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
}import * as THREE from 'three';
import { OrbitControls } from './OrbitControls.js';

// ESCENA

const scene = new THREE.Scene();



// 4. PAPEL PICADO
function crearPapelPicado(x,y,z,escala,color) {

    const grupo = new THREE.Group();
    grupo.position.set(x,y,z);

    // FORMA 
    const shape = new THREE.Shape();
    // PARTE SUPERIOr
    shape.moveTo(-1.5,0.6);
    shape.lineTo(1.5,0.6);
    shape.lineTo(1.5,0.3);

    // LADO DERECHO
    shape.quadraticCurveTo(1.5,0.05,1.2,-0.05);
    shape.quadraticCurveTo(1.15,-0.45,0.85,-0.55);
    shape.quadraticCurveTo(0.75,-0.95,0.45,-1.0);

    // PUNTA ABAJO
    shape.quadraticCurveTo(0,-1.35,-0.45,-1.0);

    // LADO IZQUIERDO
    shape.quadraticCurveTo(-0.75,-0.95,-0.85,-0.55);
    shape.quadraticCurveTo(-1.15,-0.45,-1.2,-0.05);
    shape.quadraticCurveTo(-1.5,0.05,-1.5,0.35);
    shape.lineTo(-1.5,0.6);

    // CREAR GEOMETRÍA 3D
    const geometry = new THREE.ExtrudeGeometry(shape,{depth: 0.01,bevelEnabled: false});
    geometry.center();

    // MATERIAL
    const materialPapel =   new THREE.MeshStandardMaterial({

            color: color,

            side: THREE.DoubleSide,

            roughness: 0.8,

            metalness: 0

        });

    const papel = new THREE.Mesh(geometry,materialPapel);
    papel.castShadow = true;
    papel.receiveShadow = true;
    grupo.add(papel);
    grupo.scale.set(escala,escala,escala);
    scene.add(grupo);
    return grupo;

}

// PAPEL PICADO GRANDE
crearPapelPicado(-3.5,5,-1,1.4,0xff247f);

// PAPEL PICADO MEDIANO
crearPapelPicado(0,4.7,-1,1.05,0xff8c24);

// PAPEL PICADO CHICO

crearPapelPicado(3,4.5,-1,0.7,0xffd52);

// MASS
crearPapelPicado( -1.5,5.5,-2, 0.5,0x8e44ad);
crearPapelPicado(5, 5.2,-2,0.9,0x27ae60);

//UNION PAPAEL
crearPapelPicado(0,1.2,6,1.2,0xff247f);
crearPapelPicado(-2,1.38,6,1,0xff247f);
crearPapelPicado(2,1.38,6,1,0xff247f);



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
