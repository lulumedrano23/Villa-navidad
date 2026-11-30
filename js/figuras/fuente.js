import * as THREE from 'three';

export function crearFuente() {

    const fuente = new THREE.Group();

    // BASE

    const baseGeometria = new THREE.CylinderGeometry(1.7, 1.85, 0.3, 32);
    const baseMaterial = new THREE.MeshStandardMaterial({ color: 0x77716a });
    const base = new THREE.Mesh(baseGeometria, baseMaterial);
    base.position.set(0, 0.75, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    fuente.add(base);
    // BORDE DE NIEVE
    const nieveGeometria = new THREE.CylinderGeometry(1.55, 1.7, 0.16, 32);
    const nieveMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const nieve = new THREE.Mesh(nieveGeometria, nieveMaterial);
    nieve.position.set(0, 0.98, 0);
    fuente.add(nieve);

    // CUERPO

    const cuerpoGeometria = new THREE.CylinderGeometry(0.85, 1.15, 0.75, 32);
    const cuerpoMaterial = new THREE.MeshStandardMaterial({ color: 0x9a9186 });
    const cuerpo = new THREE.Mesh(cuerpoGeometria, cuerpoMaterial);
    cuerpo.position.set(0, 1.4, 0);
    fuente.add(cuerpo);

    // PLATO SUPERIOR

    const platoGeometria = new THREE.CylinderGeometry(1.35, 1.2, 0.18, 32);
    const platoMaterial = new THREE.MeshStandardMaterial({ color: 0x77716a });
    const plato = new THREE.Mesh(platoGeometria, platoMaterial);
    plato.position.set(0, 1.88, 0);
    fuente.add(plato);

    // NIEVE SUPERIOR

    const nievePlatoGeometria = new THREE.CylinderGeometry(1.4, 1.35, 0.08, 32);
    const nievePlatoMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const nievePlato = new THREE.Mesh(nievePlatoGeometria, nievePlatoMaterial);
    nievePlato.position.set(0, 2.01, 0);
    fuente.add(nievePlato);

    return fuente;
}