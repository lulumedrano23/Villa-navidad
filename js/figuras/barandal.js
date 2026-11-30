import * as THREE from 'three';

export function crearBarandal() {

    const barandal = new THREE.Group();

    // MATERIAL

    const posteGeometria = new THREE.CylinderGeometry(0.06, 0.06, 0.65, 8);
    const posteMaterial = new THREE.MeshStandardMaterial({color: 0x25252a});

    // POSTE 1

    const poste1 = new THREE.Mesh(posteGeometria, posteMaterial);
    poste1.position.set(-5.2, 0.95, 2.8);
    barandal.add(poste1);

    // POSTE 2

    const poste2 = new THREE.Mesh(posteGeometria, posteMaterial);
    poste2.position.set(5.2, 0.95, 2.8);
    barandal.add(poste2);

    // POSTE 3

    const poste3 = new THREE.Mesh(posteGeometria, posteMaterial);
    poste3.position.set(-6, 0.95, 0);
    barandal.add(poste3);

    // POSTE 4

    const poste4 = new THREE.Mesh(posteGeometria, posteMaterial);
    poste4.position.set(6, 0.95, 0);
    barandal.add(poste4);

    // POSTE 5

    const poste5 = new THREE.Mesh(posteGeometria, posteMaterial);
    poste5.position.set(-4.5, 0.95, -3.8);
    barandal.add(poste5);

    // POSTE 6

    const poste6 = new THREE.Mesh(posteGeometria, posteMaterial);
    poste6.position.set(4.5, 0.95, -3.8);
    barandal.add(poste6);

    //poste 7
    const poste7 = new THREE.Mesh(posteGeometria, posteMaterial);
    poste7.position.set(2, 0.95, 5.6);
    barandal.add(poste7);

    //poste 8
    const poste8 = new THREE.Mesh(posteGeometria, posteMaterial);
    poste8.position.set(-2, 0.95, 5.6);
    barandal.add(poste8);

  
    return barandal;
}