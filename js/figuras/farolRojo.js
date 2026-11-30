import * as THREE from 'three';

export function crearFarolRojo(x, z) {

    const farol = new THREE.Group();

    // BASE

    const baseGeometria = new THREE.CylinderGeometry(0.18, 0.22, 0.25, 8);
    const baseMaterial = new THREE.MeshStandardMaterial({ color: 0x77716a });
    const base = new THREE.Mesh(baseGeometria, baseMaterial);
    base.position.set(0, 0.7, 0);

    farol.add(base);

    // POSTE

    const posteGeometria = new THREE.CylinderGeometry(0.06, 0.08, 0.9, 8);
    const posteMaterial = new THREE.MeshStandardMaterial({ color: 0x29252a});
    const poste = new THREE.Mesh(posteGeometria, posteMaterial);
    poste.position.set(0, 1.25, 0);
    farol.add(poste);

    // LÁMPARA

    const lamparaGeometria = new THREE.SphereGeometry(0.22, 16, 12);
    const lamparaMaterial = new THREE.MeshStandardMaterial({
        color: 0xce4f67,
        emissive: 0x770100,
        emissiveIntensity: 8
    });

    const lampara = new THREE.Mesh(lamparaGeometria, lamparaMaterial);
    lampara.position.set(0, 1.85, 0);
    farol.add(lampara);

    // LUZ

    const luz = new THREE.PointLight(0x961e1b, 5, 4);
    luz.position.set(0, 1.85, 0);
    farol.add(luz);
    return farol;
}