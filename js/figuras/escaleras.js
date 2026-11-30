import * as THREE from 'three';

export function crearEscaleras() {

    const escaleras = new THREE.Group();

    // ESCALÓN 1

    const escalon1Geometria = new THREE.BoxGeometry(4.5, 0.25, 0.8);
    const escalon1Material = new THREE.MeshStandardMaterial({ color: 0x77716a });
    const escalon1 = new THREE.Mesh(escalon1Geometria, escalon1Material);
    escalon1.position.set(0, 0.05, 5.2);
    escalon1.castShadow = true;
    escalon1.receiveShadow = true;
    escaleras.add(escalon1);

    // ESCALÓN 2

    const escalon2Geometria = new THREE.BoxGeometry(4.3, 0.25, 0.8);
    const escalon2Material = new THREE.MeshStandardMaterial({ color: 0x77716a });
    const escalon2 = new THREE.Mesh(escalon2Geometria, escalon2Material);
    escalon2.position.set(0, 0.25, 4.55);
    escaleras.add(escalon2);

    // ESCALÓN 3

    const escalon3Geometria = new THREE.BoxGeometry(4.1, 0.25, 0.8);
    const escalon3Material = new THREE.MeshStandardMaterial({ color: 0x77716a });
    const escalon3 = new THREE.Mesh(escalon3Geometria, escalon3Material);
    escalon3.position.set(0, 0.45, 3.9);
    escaleras.add(escalon3);

    // NIEVE DEL ESCALÓN

    const nieveGeometria = new THREE.BoxGeometry(4.45, 0.06, 0.65);
    const nieveMaterial = new THREE.MeshStandardMaterial({ color: 0xf4f0e8 });
    const nieve = new THREE.Mesh(nieveGeometria, nieveMaterial);
    nieve.position.set(0, 0.2, 5.2);
    escaleras.add(nieve);

    // NIEVE DEL ESCALÓN 2

    const nieve2Geometria = new THREE.BoxGeometry(4.25, 0.06, 0.65);
    const nieve2Material = new THREE.MeshStandardMaterial({ color: 0xf4f0e8 });
    const nieve2 = new THREE.Mesh(nieve2Geometria, nieve2Material);
    nieve2.position.set(0, 0.4, 4.55);
    escaleras.add(nieve2);

    // NIEVE DEL ESCALÓN 3

    const nieve3Geometria = new THREE.BoxGeometry(4.05, 0.06, 0.65);
    const nieve3Material = new THREE.MeshStandardMaterial({ color: 0xf4f0e8 });
    const nieve3 = new THREE.Mesh(nieve3Geometria, nieve3Material);
    nieve3.position.set(0, 0.6, 3.9);
    escaleras.add(nieve3);

    return escaleras;
}