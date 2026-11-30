
import * as THREE from 'three';

export function crearMontanitaNieve() {

    const montana = new THREE.Group();

    // Material de la montaña
    const materialMontana = new THREE.MeshStandardMaterial({color: 0x51522b,flatShading: true});

    // Material de la nieve
    const materialNieve = new THREE.MeshStandardMaterial({color: 0xffffff,flatShading: true});

    // Montaña principal
    const montaña1 = new THREE.Mesh(new THREE.ConeGeometry(4, 3.5, 8),materialMontana);
    montaña1.position.set(0, 1.75, 0);
    montana.add(montaña1);

    // Nieve de la montaña principal
    const nieve1 = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.5, 8),materialNieve);
    nieve1.position.set(0, 2.75, 0);
    montana.add(nieve1);

    // Montaña izquierda
    const montaña2 = new THREE.Mesh(
        new THREE.ConeGeometry(2.5, 2.5, 8),
        materialMontana
    );

    montaña2.position.set(-3, 1.25, -0.5);
    montana.add(montaña2);

    // Nieve izquierda
    const nieve2 = new THREE.Mesh(
        new THREE.ConeGeometry(1.15, 1, 8),
        materialNieve
    );

    nieve2.position.set(-3, 2, -0.5);
    montana.add(nieve2);

    // Montaña derecha
    const montaña3 = new THREE.Mesh(
        new THREE.ConeGeometry(2.8, 2.8, 8),
        materialMontana
    );

    montaña3.position.set(3, 1.4, -0.5);
    montana.add(montaña3);

    // Nieve derecha
    const nieve3 = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.1, 8),materialNieve);
    nieve3.position.set(3, 2.25, -0.5);
    montana.add(nieve3);

    return montana;
}
