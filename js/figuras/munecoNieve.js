
import * as THREE from 'three';

export function crearMunecoNieve() {

    const muneco = new THREE.Group();

    // Materiales
    const blanco = new THREE.MeshStandardMaterial({color: 0xffffff});
    const negro = new THREE.MeshStandardMaterial({color: 0x222222});
    const naranja = new THREE.MeshStandardMaterial({color: 0xff8000});
    const rojo = new THREE.MeshStandardMaterial({color: 0xd62828
    });

    // Cuerpo inferior
    const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 24),blanco);
    cuerpo.position.y = 1;
    muneco.add(cuerpo);

    // Cuerpo medio
    const pecho = new THREE.Mesh(new THREE.SphereGeometry(0.7, 24, 24),blanco);
    pecho.position.y = 2.35;
    muneco.add(pecho);

    // Cabeza
    const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 24),blanco);
    cabeza.position.y = 3.4;
    muneco.add(cabeza);


    // Sombrero - copa
    const sombrero = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.65, 20),negro);sombrero.position.y = 4.05;
    muneco.add(sombrero);

    // Sombrero - ala
    const ala = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 20),negro);
    ala.position.y = 3.72;
    muneco.add(ala);

    // Ojo izquierdo
    const ojoIzquierdo = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12),negro);
    ojoIzquierdo.position.set(-0.17, 3.48, 0.43);
    muneco.add(ojoIzquierdo);

    // Ojo derecho
    const ojoDerecho = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12),negro);
    ojoDerecho.position.set(0.17, 3.48, 0.43);
    muneco.add(ojoDerecho);

    // Nariz
    const nariz = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.55, 12),naranja);
    nariz.rotation.x = Math.PI / 2;
    nariz.position.set(0, 3.3, 0.65);
    muneco.add(nariz);

    // Bufanda
    const bufanda = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 0.85),rojo);
    bufanda.position.y = 2.85;
    muneco.add(bufanda);

    // Caída de la bufanda
    const bufandaColgante = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.65, 0.15),rojo);
    bufandaColgante.position.set(0, 2.6, 0.55);
    bufandaColgante.rotation.x=-35;
    muneco.add(bufandaColgante);

    // Botón superior
    const boton1 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12),negro);
    boton1.position.set(0, 2.65, 0.65);
    muneco.add(boton1);

    // Botón central
    const boton2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 12, 12),negro);
    boton2.position.set(0, 2.1, 0.68);
    muneco.add(boton2);

    // Botón inferior
    const boton3 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12),negro);
    boton3.position.set(0, 1.6, 0.8);
    muneco.add(boton3);

    return muneco;
}
