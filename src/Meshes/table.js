import * as THREE from 'three';

export function createTable(textureLoader) {

    const woodTexture = textureLoader.load('textures/wood_board_light.jpg' );
    const woodTextureNormal = textureLoader.load('textures/wood_table_worn_nor_gl_4k.jpg' );

    woodTexture.wrapS = THREE.RepeatWrapping;
    woodTexture.wrapT = THREE.RepeatWrapping;
    woodTexture.repeat.set(2, 2);

    const woodMaterial = new THREE.MeshStandardMaterial({
        map: woodTexture,
        normal: woodTextureNormal
    });

    const table = new THREE.Mesh(
        new THREE.BoxGeometry(40, 1, 40),
        woodMaterial
    );

    table.position.y = 0;
    table.castShadow = true;
    table.receiveShadow = true;


    return table;

}