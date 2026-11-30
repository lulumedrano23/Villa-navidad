import * as THREE from 'three';

export function crearPiso() {

    const piso = new THREE.Group();

    // PISO CIRCULAR

    const pisoGeometria = new THREE.CylinderGeometry(6.1, 6.1, 0.12, 48);

    const pisoMaterial = new THREE.MeshStandardMaterial({
        color: 0x693c00,
        roughness: 1
    });

    const pisoBase = new THREE.Mesh(pisoGeometria, pisoMaterial);

    pisoBase.position.set(0, 0.53, 0);
    pisoBase.receiveShadow = true;

    piso.add(pisoBase);

 // BORDE CON APERTURA (MEDIA LUNA)
const arc = Math.PI * 1.8;

const bordeGeometria = new THREE.TorusGeometry(6, 0.07, 8, 64, arc);
const bordeMaterial = new THREE.MeshStandardMaterial({ color: 0x39383a });
const borde = new THREE.Mesh(bordeGeometria, bordeMaterial);

borde.rotation.x = Math.PI / 2;
borde.rotation.z = Math.PI * 0.6;
borde.position.y = 1;

piso.add(borde);

    return piso;
}