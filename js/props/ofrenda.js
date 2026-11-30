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

// TAMAL

function crearTamal(x, z) {const TamalGrupo = new THREE.Group();
TamalGrupo.position.set(x,0,z);


const tamalGeo = new THREE.SphereGeometry(1,15,16);
const tamalMat = new THREE.MeshStandardMaterial({color: 0xF8E963,roughness: 0.8});
const tamal = new THREE.Mesh(tamalGeo,tamalMat);
tamal.scale.set(2.2,0.8,0.9  );
tamal.position.set(0,1,0);

tamal.castShadow = true;
tamal.receiveShadow = true;

TamalGrupo.add(tamal);
scene.add(TamalGrupo);

}

crearTamal(4,-0.5,0);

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

//HAY UNA FUNCION PARA HACER HOLLOS EN EL PAPEL PERO NO LA ENTIENDO MAESTRA
//TAMBIEN HAY OTRA PARA PEGAR IMAGENES ES VALIDO?

