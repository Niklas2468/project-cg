import * as THREE from 'three';

export function createBoard(textureLoader) {

    const lightWoodTexture = textureLoader.load(
        '/textures/wood_table.jpg'
    );

    lightWoodTexture.wrapS = THREE.RepeatWrapping;
    lightWoodTexture.wrapT = THREE.RepeatWrapping;
    lightWoodTexture.repeat.set(1, 2);

    const woodMaterial = new THREE.MeshStandardMaterial({
        map: lightWoodTexture,
        roughness: 0.3,
        metalness: 0
    });

    const size = 18.5;
    const board = new THREE.Mesh(
        new THREE.BoxGeometry(size, 0.5, size),
        woodMaterial
    );

    board.position.y = 0.7;
    board.castShadow = true;
    board.receiveShadow = true;
    
    
    return board;
}