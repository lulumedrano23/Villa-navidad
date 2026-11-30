import * as THREE from 'three';

export function crearCasa(x, z, escala) {

    const casa = new THREE.Group();

    // PAREDES

    const paredesGeometria = new THREE.BoxGeometry(2.2, 2, 1.4);
    const paredesMaterial = new THREE.MeshStandardMaterial({ color: 0x8a4b2d });
    const paredes = new THREE.Mesh(paredesGeometria, paredesMaterial);
    paredes.position.set(0, 1.5, 0);
    paredes.castShadow = true;
    paredes.receiveShadow = true;
    casa.add(paredes);

    // VIGA IZQUIERDA

    const vigaIzquierdaGeometria = new THREE.BoxGeometry(0.12, 2, 0.12);
    const vigaIzquierdaMaterial = new THREE.MeshStandardMaterial({ color: 0x302522 });
    const vigaIzquierda = new THREE.Mesh(vigaIzquierdaGeometria, vigaIzquierdaMaterial);
    vigaIzquierda.position.set(-1, 1.5, 0.76);
    casa.add(vigaIzquierda);

    // VIGA DERECHA

    const vigaDerechaGeometria = new THREE.BoxGeometry(0.12, 2, 0.12);
    const vigaDerechaMaterial = new THREE.MeshStandardMaterial({ color: 0x302522 });
    const vigaDerecha = new THREE.Mesh(vigaDerechaGeometria, vigaDerechaMaterial);
    vigaDerecha.position.set(1, 1.5, 0.76);
    casa.add(vigaDerecha);

    // VIGA HORIZONTAL

    const vigaHorizontalGeometria = new THREE.BoxGeometry(2.2, 0.12, 0.12);
    const vigaHorizontalMaterial = new THREE.MeshStandardMaterial({ color: 0x302522 });
    const vigaHorizontal = new THREE.Mesh(vigaHorizontalGeometria, vigaHorizontalMaterial);
    vigaHorizontal.position.set(0, 1.5, 0.78);
    casa.add(vigaHorizontal);

    // VENTANA IZQUIERDA

    const ventanaIzquierdaGeometria = new THREE.BoxGeometry(0.48, 0.62, 0.08);
    const ventanaIzquierdaMaterial = new THREE.MeshStandardMaterial({color: 0xffbd55, emissive: 0xff8a22,emissiveIntensity: 1.2});
    const ventanaIzquierda = new THREE.Mesh(ventanaIzquierdaGeometria, ventanaIzquierdaMaterial);
    ventanaIzquierda.position.set(-0.58, 1.75, 0.75);
    casa.add(ventanaIzquierda);
    // VENTANA DERECHA

    const ventanaDerechaGeometria = new THREE.BoxGeometry(0.48, 0.62, 0.08);
    const ventanaDerechaMaterial = new THREE.MeshStandardMaterial({color: 0xffbd55,emissive: 0xff8a22,emissiveIntensity: 1.2});
    const ventanaDerecha = new THREE.Mesh(ventanaDerechaGeometria, ventanaDerechaMaterial);
    ventanaDerecha.position.set(0.58, 1.75, 0.75);
    casa.add(ventanaDerecha);

    // PUERTA

    const puertaGeometria = new THREE.BoxGeometry(0.42, 0.9, 0.1);
    const puertaMaterial = new THREE.MeshStandardMaterial({ color: 0x4b2d20 });
    const puerta = new THREE.Mesh(puertaGeometria, puertaMaterial);
    puerta.position.set(0, 0.95, 0.76);
    casa.add(puerta);

    // TECHO IZQUIERDO

    const techoIzquierdoGeometria = new THREE.BoxGeometry(1.35, 0.4, 1.8);
    const techoIzquierdoMaterial = new THREE.MeshStandardMaterial({ color: 0x292d38 });
    const techoIzquierdo = new THREE.Mesh(techoIzquierdoGeometria, techoIzquierdoMaterial);
    techoIzquierdo.position.set(-0.50, 2.50, 0);
    techoIzquierdo.rotation.z = 0.45;    
    techoIzquierdo.castShadow = true;
    casa.add(techoIzquierdo);

    // TECHO DERECHO

    const techoDerechoGeometria = new THREE.BoxGeometry(1.3, 0.4, 1.8);
    const techoDerechoMaterial = new THREE.MeshStandardMaterial({ color: 0x292d38 });
    const techoDerecho = new THREE.Mesh(techoDerechoGeometria, techoDerechoMaterial);

    techoDerecho.position.set(0.50, 2.55, 0);
    techoDerecho.rotation.z = -0.45;
    techoDerecho.castShadow = true;
    casa.add(techoDerecho);

    // NIEVE DEL TECHO IZQUIERDO

    const nieveIzquierdaGeometria = new THREE.BoxGeometry(1.4, 0.12, 1.85);
    const nieveIzquierdaMaterial = new THREE.MeshStandardMaterial({ color: 0xf4f0e8 });
    const nieveIzquierda = new THREE.Mesh(nieveIzquierdaGeometria, nieveIzquierdaMaterial);
    nieveIzquierda.position.set(-0.65, 2.70, 0);
    nieveIzquierda.rotation.z = 0.55;
    casa.add(nieveIzquierda);

    // NIEVE DEL TECHO DERECHO

    const nieveDerechaGeometria = new THREE.BoxGeometry(1.4, 0.12, 1.85);
    const nieveDerechaMaterial = new THREE.MeshStandardMaterial({ color: 0xf4f0e8 });
    const nieveDerecha = new THREE.Mesh(nieveDerechaGeometria, nieveDerechaMaterial);
    nieveDerecha.position.set(0.65, 2.75, 0);
    nieveDerecha.rotation.z = -0.55;
    casa.add(nieveDerecha);

    // CHIMENEA

    const chimeneaGeometria = new THREE.BoxGeometry(0.28, 0.75, 0.3);
    const chimeneaMaterial = new THREE.MeshStandardMaterial({ color: 0x8c3028 });
    const chimenea = new THREE.Mesh(chimeneaGeometria, chimeneaMaterial);
    chimenea.position.set(0.65, 3, -0.35);
    casa.add(chimenea);

    return casa;
}