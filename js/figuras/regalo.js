
import * as THREE from 'three';

export function crearRegalo() {

    const regalo = new THREE.Group();

    // Materiales
    const materialCaja = new THREE.MeshStandardMaterial({
        color: 0xc62828
    });

    const materialListon = new THREE.MeshStandardMaterial({
        color: 0xffd700
    });

    // Caja
    const geometriaCaja = new THREE.BoxGeometry(2, 1.5, 2);
    const caja = new THREE.Mesh(geometriaCaja, materialCaja);

    caja.position.y = 0.75;
    regalo.add(caja);

    // Tapa
    const geometriaTapa = new THREE.BoxGeometry(2.15, 0.25, 2.15);
    const tapa = new THREE.Mesh(geometriaTapa, materialCaja);

    tapa.position.y = 1.625;
    regalo.add(tapa);

    // Listón vertical frontal
    const geometriaListon1 = new THREE.BoxGeometry(0.25, 1.5, 2.03);
    const liston1 = new THREE.Mesh(geometriaListon1, materialListon);

    liston1.position.set(0, 0.75, 0);
    regalo.add(liston1);

    // Listón horizontal superior
    const geometriaListon2 = new THREE.BoxGeometry(2.16, 0.15, 0.25);
    const liston2 = new THREE.Mesh(geometriaListon2, materialListon);

    liston2.position.y = 1.78;
    regalo.add(liston2);

    // Moño izquierdo
    const geometriaMono = new THREE.TorusGeometry(0.3, 0.09, 8, 16);
    const monoIzquierdo = new THREE.Mesh(geometriaMono, materialListon);

    monoIzquierdo.scale.set(1, 0.7, 0.5);
    monoIzquierdo.position.set(-0.22, 1.95, 0);
    regalo.add(monoIzquierdo);

    // Moño derecho
    const monoDerecho = new THREE.Mesh(geometriaMono, materialListon);

    monoDerecho.scale.set(1, 0.7, 0.5);
    monoDerecho.position.set(0.22, 1.95, 0);
    regalo.add(monoDerecho);

    // Centro del moño
    const centro = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 12, 12),
        materialListon
    );

    centro.position.y = 1.95;
    regalo.add(centro);

    return regalo;
}
