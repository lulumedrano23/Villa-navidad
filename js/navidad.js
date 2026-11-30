import * as THREE from 'three';
import { OrbitControls } from './OrbitControls.js';
import { crearPlataforma } from './figuras/plataforma.js';
import { crearEscaleras } from './figuras/escaleras.js';
import { crearFuente } from './figuras/fuente.js';
import { crearBarandal } from './figuras/barandal.js';
import { crearCasa } from './figuras/casa.js';
import { crearPiso } from './figuras/piso.js';
import { crearArbol } from './figuras/arbol.js';
import { crearPersonaje } from './figuras/personaje.js';
import { crearFarol } from './figuras/farol.js';
import { crearFarolRojo } from './figuras/farolRojo.js';
import { crearNieve } from './figuras/nieve.js';
import { crearRegalo } from './figuras/regalo.js';
import { crearMontanitaNieve } from './figuras/montanitaNieve.js';
import { crearMunecoNieve } from './figuras/munecoNieve.js';


// ESCENA
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

// CÁMARA
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(10, 7, 14);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Activar sombras
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// Color correcto
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

// CONTROLES
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 2;
controls.maxDistance = 30;
controls.target.set(0, 2.2, 0);

// Luz ambiental
const ambientLight = new THREE.AmbientLight(0xffffff, .1);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(3, 10, 5);
directionalLight.castShadow = true;

// CALIDAD
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
scene.add(directionalLight);

//EMPIEZO
// PISO
const floorGeometry = new THREE.PlaneGeometry(100, 100);
const floorMaterial = new THREE.MeshStandardMaterial({ color: 0x3e3028, roughness: 0.8 });
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// MATERIALES
function crearMaterial(color) { return new THREE.MeshStandardMaterial({ color: color, roughness: 0.7, metalness: 0 }); }

// PLATAFORMA
const plataforma = crearPlataforma();
plataforma.position.set(0, .2, 0);
scene.add(plataforma);

// ESCALERAS
const escaleras = crearEscaleras();
escaleras.position.set(0, 0, 2.7);
scene.add(escaleras);

//PISO
const pisoVilla = crearPiso();
pisoVilla.position.set(0, .2, 0);
scene.add(pisoVilla);

// FUENTE
const fuente = crearFuente();
fuente.position.set(0, .2, 0);
scene.add(fuente);

// BARANDAL
const barandal = crearBarandal();
scene.add(barandal);

// CASA
const casa1 = crearCasa(-4.5, -3.2, 1);
casa1.position.set(-4.6, .25, -3.5);
casa1.rotation.y = 0.50;
scene.add(casa1);

const casa2 = crearCasa(-2.1, -4.2, 0.9);
casa2.position.set(-2.2, .25, -4.3);
casa2.rotation.y = 0.29;
scene.add(casa2);

const casa3 = crearCasa(0.2, -4.3, 1.15);
casa3.position.set(.3, .25, -5);
scene.add(casa3);

const casa4 = crearCasa(2.8, -3.7, 0.95);
casa4.position.set(3, .25, -4.3);
casa4.rotation.y = -0.29;
scene.add(casa4);

const casa5 = crearCasa(4.8, -2.1, 1);
casa5.position.set(5.2, .25, -2.5);
casa5.rotation.y = -0.60;
scene.add(casa5);

// ÁRBOL CENTRAL
const arbol = crearArbol();
arbol.position.set(0, .2, 0);
scene.add(arbol);

// PERSONAJE
const personaje1 = crearPersonaje(-4.2, 2.1, 0x9b2424);
scene.add(personaje1);

const personaje2 = crearPersonaje(4.2, 2.1, 0x9b2424);
scene.add(personaje2);

const personaje3 = crearPersonaje(-2.8, 4, 0x284b86);
scene.add(personaje3);

const personaje4 = crearPersonaje(2.8, 4, 0x9b2424);
scene.add(personaje4);

const personaje5 = crearPersonaje(2, 3, 0x284b86);
scene.add(personaje5);

const personaje6 = crearPersonaje(-2.2, 2.5, 0x284b86);
scene.add(personaje6);

const personaje7 = crearPersonaje(-3, -2, 0x284b86);
scene.add(personaje7);

const personaje8 = crearPersonaje(2, -2.2, 0x9b2424);
scene.add(personaje8);


// FAROLES
const farol1 = crearFarol();
farol1.position.set(-5.5, .2, .2);
scene.add(farol1);

const farol2 = crearFarol();
farol2.position.set(-4.3, .2, 3.5);
scene.add(farol2);

const farol3 = crearFarol();
farol3.position.set(-2, .2, 5.2);
scene.add(farol3);

const farol4 = crearFarol();
farol4.position.set(2, .2, 5.2);
scene.add(farol4);

const farol5 = crearFarol();
farol5.position.set(4.3, .2, 3.5);
scene.add(farol5);

const farol6 = crearFarol();
farol6.position.set(5.5, .2, .2);
scene.add(farol6);

const farolRojo1 = crearFarolRojo();
farolRojo1.position.set(-5.5, .2, 1.8);
scene.add(farolRojo1);

const farolRojo2 = crearFarolRojo();
farolRojo2.position.set(-3.3, .2, 4.5);
scene.add(farolRojo2);

const farolRojo3 = crearFarolRojo();
farolRojo3.position.set(3.3, .2, 4.5);
scene.add(farolRojo3);

const farolRojo4 = crearFarolRojo();
farolRojo4.position.set(5.5, .2, 1.8);
scene.add(farolRojo4);

// NIEVE
const nieve = crearNieve();
scene.add(nieve);

// REGALO
const regalo1 = crearRegalo();
regalo1.position.set(-2.1, .8, 0);
regalo1.scale.set(0.3, 0.3, 0.3);
scene.add(regalo1);

const regalo2 = crearRegalo();
regalo2.position.set(-1.9, .8, 1);
regalo2.scale.set(0.3, 0.3, 0.3);
regalo2.rotation.y = 156;
scene.add(regalo2);

const regalo3 = crearRegalo();
regalo3.position.set(-1.3, .8, 1.8);
regalo3.scale.set(0.3, 0.3, 0.3);
regalo3.rotation.y = 85;
scene.add(regalo3);

const regalo4 = crearRegalo();
regalo4.position.set(-.2, .8, 2.2);
regalo4.scale.set(0.3, 0.3, 0.3);
scene.add(regalo4);

const regalo5 = crearRegalo();
regalo5.position.set(2.1, .8, 0);
regalo5.scale.set(0.3, 0.3, 0.3);
scene.add(regalo5);

const regalo6 = crearRegalo();
regalo6.position.set(1.9, .8, 1);
regalo6.scale.set(0.3, 0.3, 0.3);
regalo6.rotation.y = 35;
scene.add(regalo6);

const regalo7 = crearRegalo();
regalo7.position.set(1.3, .8, 1.8);
regalo7.scale.set(0.3, 0.3, 0.3);
regalo7.rotation.y = 45;
scene.add(regalo7);

// Crear montaña de nieve
const montana = crearMontanitaNieve();
montana.position.set(0, 0, -7);
montana.scale.set(2.5, 2.5, .5);
scene.add(montana);

const montana2 = crearMontanitaNieve();
montana2.position.set(-14, 0, -3);
montana2.scale.set(1.5, 1.5, .5);
montana2.rotation.y = Math.PI / 2;
scene.add(montana2);

const montana3 = crearMontanitaNieve();
montana3.position.set(14, 0, -3);
montana3.scale.set(1.5, 1.5, .5);
montana3.rotation.y = -Math.PI / 2;
scene.add(montana3);

const montana4 = crearMontanitaNieve();
montana4.position.set(0, 0, -10);
montana4.scale.set(4.5, 4.5, .5);
montana4.rotation.y = Math.PI;
scene.add(montana4);

const montana5 = crearMontanitaNieve();
montana5.position.set(-17, 0, -3);
montana5.scale.set(2.5, 2.5, .5);
montana5.rotation.y = Math.PI / 2;
scene.add(montana5);

const montana6 = crearMontanitaNieve();
montana6.position.set(18, 0, -3);
montana6.scale.set(2.5, 2.5, .5);
montana6.rotation.y = -Math.PI / 2;
scene.add(montana6);

// Crear muñeco de nieve
const muneco = crearMunecoNieve();
muneco.position.set(3.5, 0, 0);
scene.add(muneco);


// HOTSPOTS (CLIC CON RAYCASTER + ACERCAMIENTO DE CÁMARA)
const hotspotsData = [
    {
        nombre: '1. Árbol Central',
        pos: [0, 5.8, 0],
        camPos: [0, 4.5, 6.5],
        lookAt: [0, 3.0, 0],
        info: 'El corazón de la villa, iluminado y rodeado de detalles festivos.'
    },
    {
        nombre: '2. Fuente de la Plaza',
        pos: [0, 2.1, 1.5],
        camPos: [2.8, 2.6, 5.2],
        lookAt: [0, 1.0, 0],
        info: 'Fuente central ubicada en la plataforma principal de la villa.'
    },
    {
        nombre: '3. Escaleras de Acceso',
        pos: [0, 1.8, 7.3],
        camPos: [0, 2.4, 20],
        lookAt: [0, 0.8, 2.7],
        info: 'Entrada frontal que conecta el suelo nevado con la plataforma.'
    },
    {
        nombre: '4. Muñeco de Nieve',
        pos: [3.5, 4.4, 0],
        camPos: [6.5, 2.8, 3.5],
        lookAt: [3.5, 1.8, 0],
        info: 'Personaje navideño con sombrero y bufanda junto al recorrido.'
    },
    {
        nombre: '5. Casas de la Villa',
        pos: [0.3, 4.2, -4.5],
        camPos: [0.3, 3.2, -0.5],
        lookAt: [0.3, 1.8, -4.5],
        info: 'Fachadas cálidas y techos nevados que enmarcan el fondo.'
    },
    {
        nombre: '6. Zona de Regalos',
        pos: [-1.8, 1.8, 1.2],
        camPos: [-3.5, 2.4, 4.8],
        lookAt: [-1.5, 0.8, 1.0],
        info: 'Cajas envueltas listas para celebrar en la plaza.'
    },
    {
        nombre: '7. Visitantes de la Villa',
        pos: [-2.8, 2.2, 4.0],
        camPos: [-5.2, 2.5, 7.2],
        lookAt: [-2.8, 1.1, 4.0],
        info: 'Personajes paseando entre los adornos y la iluminación.'
    },
    {
        nombre: '8. Faroles y Calidez',
        pos: [4.3, 2.6, 3.5],
        camPos: [7.2, 2.7, 6.5],
        lookAt: [4.3, 1.4, 3.5],
        info: 'Postes iluminados que guían el sendero por la noche.'
    },
    {
        nombre: '9. Montañas Nevadas',
        pos: [0, 7, -3.5],
        camPos: [0, 10, 25.0],
        lookAt: [0, 2.0, -8.5],
        info: 'Relieves de nieve que rodean y dan profundidad al paisaje.'
    },
    {
        nombre: '10. Nevada y Ambiente',
        pos: [-4.6, 4.8, -3.5],
        camPos: [-7.5, 4.5, 2.5],
        lookAt: [-3.5, 2.2, -2.5],
        info: 'Caída de nieve y contraste de luces sobre toda la villa.'
    }
];

let hud = document.getElementById('hotspot-hud');
let hudTitulo = document.getElementById('hotspot-titulo');
let hudInfo = document.getElementById('hotspot-info');

if (!hud) {
    hud = document.createElement('div');
    hud.id = 'hotspot-hud';
    hud.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(15, 15, 15, 0.92);
        color: #fff;
        padding: 12px 22px;
        border-radius: 10px;
        font-family: sans-serif;
        display: none;
        pointer-events: none;
        text-align: center;
        border: 2px solid #ffd166;
        z-index: 9999;
    `;
    hudTitulo = document.createElement('strong');
    hudTitulo.id = 'hotspot-titulo';
    hudTitulo.style.cssText = 'display: block; font-size: 16px; color: #ffd166;';

    hudInfo = document.createElement('p');
    hudInfo.id = 'hotspot-info';
    hudInfo.style.cssText = 'margin: 4px 0 0; font-size: 14px;';

    hud.appendChild(hudTitulo);
    hud.appendChild(hudInfo);
    document.body.appendChild(hud);
}

const marcadorGeo = new THREE.SphereGeometry(0.35, 20, 20);
const marcadores = [];

hotspotsData.forEach((spot) => {
    const marcadorMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
    const mesh = new THREE.Mesh(marcadorGeo, marcadorMat);
    mesh.position.set(...spot.pos);
    mesh.userData = {
        nombre: spot.nombre,
        info: spot.info,
        camPos: spot.camPos,
        lookAt: spot.lookAt
    };
    scene.add(mesh);
    marcadores.push(mesh);
});

const raycaster = new THREE.Raycaster();
const puntero = new THREE.Vector2();

let downX = 0;
let downY = 0;
let camaraDestino = null;
let targetDestino = null;

controls.addEventListener('start', () => {
    camaraDestino = null;
    targetDestino = null;
});

window.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    downY = e.clientY;
});

window.addEventListener('pointerup', (e) => {
    const distanciaArrastre = Math.hypot(e.clientX - downX, e.clientY - downY);
    if (distanciaArrastre > 6) return;

    const rect = renderer.domElement.getBoundingClientRect();
    puntero.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    puntero.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(puntero, camera);
    const impactos = raycaster.intersectObjects(marcadores, false);

    if (impactos.length > 0) {
        const datos = impactos[0].object.userData;
        hudTitulo.textContent = datos.nombre;
        hudInfo.textContent = datos.info;
        hud.style.display = 'block';

        if (datos.camPos && datos.lookAt) {
            camaraDestino = new THREE.Vector3(...datos.camPos);
            targetDestino = new THREE.Vector3(...datos.lookAt);
        }
    } else {
        hud.style.display = 'none';
    }
});


/////////////////////ANIMACIION Y FINAL////////////////////////////

function animate() {
    requestAnimationFrame(animate);

    const tiempo = performance.now() * 0.004;
    marcadores.forEach((m, idx) => {
        const escala = 1 + Math.sin(tiempo + idx) * 0.15;
        m.scale.setScalar(escala);
    });

    if (camaraDestino && targetDestino) {
        camera.position.lerp(camaraDestino, 0.06);
        controls.target.lerp(targetDestino, 0.06);

        if (
            camera.position.distanceTo(camaraDestino) < 0.05 &&
            controls.target.distanceTo(targetDestino) < 0.05
        ) {
            camera.position.copy(camaraDestino);
            controls.target.copy(targetDestino);
            camaraDestino = null;
            targetDestino = null;
        }
    }

    controls.update();
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});