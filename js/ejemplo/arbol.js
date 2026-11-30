import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xA9D6E5);

const camera = new THREE.PerspectiveCamera(75,window.innerWidth / window.innerHeight,0.1,1000);
camera.position.set(0, 2, 8);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth,window.innerHeight);
document.body.appendChild(renderer.domElement);

//Agregamos Grid para apoyo visual
const size=20;
const divisions=20;
const gridHelper=new THREE.GridHelper(size,divisions);
scene.add(gridHelper);

//Agregamos ejes a toda la escena
const axesHelper=new THREE.AxesHelper(5);
scene.add(axesHelper);

//Seccion para iniciar nuestro plano y sus configuraciones
const planeGeometry = new THREE.PlaneGeometry(20, 20);
const planeMaterial = new THREE.MeshBasicMaterial({color: 0x7FB069});
const plane = new THREE.Mesh(planeGeometry,planeMaterial);
plane.rotation.x = -Math.PI / 2;
plane.position.y=0
plane.receiveShadow=true;
scene.add(plane);    //siempre se agrega a la escena, de lo contrario no aparece

//Inica el arbol
const logGeometry = new THREE.CylinderGeometry(0.5,1,5,8);
const logMaterial = new THREE.MeshBasicMaterial({color: 0x8C5A2B});
const log = new THREE.Mesh(logGeometry,logMaterial);
log.position.y =0.05;
log.scale.set(0.8,1,0.8);
scene.add(log);

const leafsGeometry = new THREE.SphereGeometry(1.5,10,16);
const leafMaterial = new THREE.MeshBasicMaterial({color: 0x8C5A2B});
const leaf1 = new THREE.Mesh(leafsGeometry,leafMaterial);
leaf1.position.y = 4.7;
scene.add(leaf1);

const leaf2 = new THREE.Mesh(leafsGeometry,leafMaterial);
leaf2.position.set(-1.1, 3.5, 0);
scene.add(leaf2);

const leaf3 = new THREE.Mesh(leafsGeometry,leafMaterial);
leaf3.position.set(1.1, 3.5, 0);
scene.add(leaf3)

const leaf4 = new THREE.Mesh(leafsGeometry,leafMaterial);
leaf4.position.set(0, 2.5, 0);
leaf4.scale.set(0.6,0.6,0.6);
scene.add(leaf4)
//fin del arbol

const ambientLight = new THREE.AmbientLight(0xffffff,0.5);
scene.add(ambientLight);

renderer.render(scene,camera);