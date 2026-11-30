import * as THREE from 'three';

export function crearPlataforma() {

    const plataforma = new THREE.Group();

    // BASE

    const baseGeometria = new THREE.CylinderGeometry(7, 7, 0.45, 48);

    const baseMaterial = new THREE.MeshStandardMaterial({
        color: 0x693c00,
        roughness: 0.9
    });

    const base = new THREE.Mesh(baseGeometria, baseMaterial);

    base.position.set(0, 0, 0);
    base.castShadow = true;
    base.receiveShadow = true;

    plataforma.add(base);

    // BORDE

    const bordeGeometria = new THREE.CylinderGeometry(6.8, 7, 0.2, 48);

    const bordeMaterial = new THREE.MeshStandardMaterial({
        color: 0x311600
    });

    const borde = new THREE.Mesh(bordeGeometria, bordeMaterial);

    borde.position.set(0, 0.3, 0);

    plataforma.add(borde);

    // NIEVE

    const nieveGeometria = new THREE.CylinderGeometry(6.7, 6.8, 0.12, 48);

    const nieveMaterial = new THREE.MeshStandardMaterial({
        color: 0xf3eee3
    });

    const nieve = new THREE.Mesh(nieveGeometria, nieveMaterial);

    nieve.position.set(0, 0.44, 0);

    plataforma.add(nieve);

    return plataforma;
}