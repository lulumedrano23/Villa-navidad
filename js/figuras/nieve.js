import * as THREE from 'three';

export function crearNieve() {

    const nieve = new THREE.Group();

    // IZQUIERDA
    const montanaIzquierdaGeometria = new THREE.DodecahedronGeometry(1.5, 0);
    const montanaMaterial = new THREE.MeshStandardMaterial({color: 0xf4f0e8});
    const montanaIzquierda = new THREE.Mesh(montanaIzquierdaGeometria,montanaMaterial);
    montanaIzquierda.position.set(-7.5, 0.5, -3);
    montanaIzquierda.scale.set(1.5, 0.8, 1);
    montanaIzquierda.receiveShadow = true;
    nieve.add(montanaIzquierda);

    // MONTAÑA DERECHA
    const montanaDerechaGeometria = new THREE.DodecahedronGeometry(1.5, 0);
    const montanaDerechaMaterial = new THREE.MeshStandardMaterial({ color: 0xf4f0e8});
    const montanaDerecha = new THREE.Mesh(montanaDerechaGeometria,montanaDerechaMaterial);
    montanaDerecha.position.set(7.5, 0.5, -3);
    montanaDerecha.scale.set(1.5, 0.8, 1);
    montanaDerecha.receiveShadow = true;
    nieve.add(montanaDerecha);

    // NIEVE FRONTAL IZQUIERDA

    const nieveFrontalIzquierdaGeometria = new THREE.SphereGeometry(1.2, 12, 8);
    const nieveFrontalMaterial = new THREE.MeshStandardMaterial({color: 0xf4f0e8});
    const nieveFrontalIzquierda = new THREE.Mesh(nieveFrontalIzquierdaGeometria,nieveFrontalMaterial);
    nieveFrontalIzquierda.position.set(-6, 0.3, 5);
    nieveFrontalIzquierda.scale.set(1.5, 0.4, 1);
    nieve.add(nieveFrontalIzquierda);

    // NIEVE FRONTAL DERECHA

    const nieveFrontalDerechaGeometria = new THREE.SphereGeometry(1.2, 12, 8);
    const nieveFrontalDerechaMaterial = new THREE.MeshStandardMaterial({ color: 0xf4f0e8});
    const nieveFrontalDerecha = new THREE.Mesh( nieveFrontalDerechaGeometria,nieveFrontalDerechaMaterial);
    nieveFrontalDerecha.position.set(6, 0.3, 5);
    nieveFrontalDerecha.scale.set(1.5, 0.4, 1);
    nieve.add(nieveFrontalDerecha);

    return nieve;
}