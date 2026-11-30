import * as THREE from 'three';

export function crearArbol() {

    const arbol = new THREE.Group();

    // TRONCO

    const troncoGeometria = new THREE.CylinderGeometry(0.12, 0.16, 0.8, 8);
    const troncoMaterial = new THREE.MeshStandardMaterial({ color: 0x68402b });
    const tronco = new THREE.Mesh(troncoGeometria, troncoMaterial);
    tronco.position.set(0, 2.45, 0);
    tronco.castShadow = true;
    arbol.add(tronco);

    // PARTE INFERIOR

    const copa1Geometria = new THREE.ConeGeometry(1.05, 1.5, 12);
    const copa1Material = new THREE.MeshStandardMaterial({ color: 0x174b35 });
    const copa1 = new THREE.Mesh(copa1Geometria, copa1Material);
    copa1.position.set(0, 3.1, 0);
    copa1.castShadow = true;
    arbol.add(copa1);

    //  MEDIO

    const copa2Geometria = new THREE.ConeGeometry(0.82, 1.4, 12);
    const copa2Material = new THREE.MeshStandardMaterial({ color: 0x1d6040 });
    const copa2 = new THREE.Mesh(copa2Geometria, copa2Material);
    copa2.position.set(0, 3.85, 0);
    copa2.castShadow = true;
    arbol.add(copa2);

    // ARRIBA

    const copa3Geometria = new THREE.ConeGeometry(0.58, 1.25, 12);
    const copa3Material = new THREE.MeshStandardMaterial({ color: 0x174b35 });
    const copa3 = new THREE.Mesh(copa3Geometria, copa3Material);
    copa3.position.set(0, 4.55, 0);
    copa3.castShadow = true;
    arbol.add(copa3);

    // ESTRELLA
    const estrellaGeometria = new THREE.SphereGeometry(0.16, 12, 12);
    const estrellaMaterial = new THREE.MeshStandardMaterial({
        color: 0xffd34e,
        emissive: 0xffa500,
        emissiveIntensity: 1
    });
    const estrella = new THREE.Mesh(estrellaGeometria, estrellaMaterial);
    estrella.position.set(0, 5.25, 0);
    arbol.add(estrella);
    return arbol;
}