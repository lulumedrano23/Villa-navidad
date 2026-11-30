import * as THREE from 'three';

export function crearPersonaje(x, z, colorRopa) {

    const personaje = new THREE.Group();

    // CUERPO

    const cuerpoGeometria = new THREE.CylinderGeometry(0.18, 0.25, 0.55, 12);
    const cuerpoMaterial = new THREE.MeshStandardMaterial({color: colorRopa});
    const cuerpo = new THREE.Mesh(cuerpoGeometria, cuerpoMaterial);
    cuerpo.position.set(0, 0.85, 0);
    cuerpo.castShadow = true;
    personaje.add(cuerpo);

    // CABEZA

    const cabezaGeometria = new THREE.SphereGeometry(0.16, 16, 12);
    const cabezaMaterial = new THREE.MeshStandardMaterial({color: 0xf0c49b});
    const cabeza = new THREE.Mesh(cabezaGeometria, cabezaMaterial);
    cabeza.position.set(0, 1.22, 0);
    personaje.add(cabeza);

    // GORRO

    const gorroGeometria = new THREE.ConeGeometry(0.18, 0.35, 12);
    const gorroMaterial = new THREE.MeshStandardMaterial({color: 0x9b2424 });
    const gorro = new THREE.Mesh(gorroGeometria, gorroMaterial);
    gorro.position.set(0, 1.48, 0);
    personaje.add(gorro);
    personaje.position.set(x, 0, z);

    return personaje;
}