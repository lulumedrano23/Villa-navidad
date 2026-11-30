import * as THREE from 'three';
import { EventDispatcher } from 'three';

class PointerLockControls extends EventDispatcher {
    constructor(camera, domElement) {
        super();
        this.camera = camera;
        this.domElement = domElement;
        this.isLocked = false;

        this.minPolarAngle = 0;
        this.maxPolarAngle = Math.PI;
        this.pointerSpeed = 1.0;

        const _euler = new THREE.Euler(0, 0, 0, 'YXZ');
        const _PI_2 = Math.PI / 2;
        const _vec = new THREE.Vector3();

        const onMouseMove = (event) => {
            if (!this.isLocked) return;

            const movementX = event.movementX || 0;
            const movementY = event.movementY || 0;

            _euler.setFromQuaternion(this.camera.quaternion);
            _euler.y -= movementX * 0.002 * this.pointerSpeed;
            _euler.x -= movementY * 0.002 * this.pointerSpeed;
            _euler.x = Math.max(_PI_2 - this.maxPolarAngle, Math.min(_PI_2 - this.minPolarAngle, _euler.x));

            this.camera.quaternion.setFromEuler(_euler);
            this.dispatchEvent({ type: 'change' });
        };

        const onPointerlockChange = () => {
            if (this.domElement.ownerDocument.pointerLockElement === this.domElement) {
                this.dispatchEvent({ type: 'lock' });
                this.isLocked = true;
            } else {
                this.dispatchEvent({ type: 'unlock' });
                this.isLocked = false;
            }
        };

        const onPointerlockError = () => {
            console.error('PointerLockControls: Error al bloquear el puntero.');
        };

        this.connect = () => {
            this.domElement.ownerDocument.addEventListener('mousemove', onMouseMove);
            this.domElement.ownerDocument.addEventListener('pointerlockchange', onPointerlockChange);
            this.domElement.ownerDocument.addEventListener('pointerlockerror', onPointerlockError);
        };

        this.disconnect = () => {
            this.domElement.ownerDocument.removeEventListener('mousemove', onMouseMove);
            this.domElement.ownerDocument.removeEventListener('pointerlockchange', onPointerlockChange);
            this.domElement.ownerDocument.removeEventListener('pointerlockerror', onPointerlockError);
        };

        this.dispose = () => {
            this.disconnect();
        };

        this.lock = () => {
            this.domElement.requestPointerLock();
        };

        this.unlock = () => {
            this.domElement.ownerDocument.exitPointerLock();
        };

        this.moveForward = (distance) => {
            _vec.setFromMatrixColumn(this.camera.matrix, 0);
            _vec.crossVectors(this.camera.up, _vec);
            this.camera.position.addScaledVector(_vec, distance);
        };

        this.moveRight = (distance) => {
            _vec.setFromMatrixColumn(this.camera.matrix, 0);
            this.camera.position.addScaledVector(_vec, distance);
        };

        this.connect();
    }
}

export { PointerLockControls };