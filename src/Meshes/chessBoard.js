import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';

import { createBoard } from './board.js';

export async function createChessBoard(textureLoader) { 

    
    const chessBoard = createBoard(textureLoader);

    //GRID
    const grid = new THREE.Group()
    //double loop for an 8x8 grid
    for(let i =0;i<8;i++){
        for(let j =0;j<8;j++){
            
            //create squares geometry
            const size = 2
            const squareWidth = size;
            const squareHeight =  size;
            const squareGeometry = new THREE.PlaneGeometry(
                squareWidth,
                squareHeight
            );
            
            //decide square color
            const squareIsEven = (i+j)%2 == 0;
            const squareMaterial = new THREE.MeshStandardMaterial({ 
                color: squareIsEven ? 0xffffff : 0x00000 
            });

            const square = new THREE.Mesh(squareGeometry, squareMaterial);

            square.position.set(size*i,0,size*j)
            square.rotation.x = -Math.PI / 2;

            grid.add(square);
        }
    }

    const xOffset = -7
    const yOffset = -7
    grid.position.set(xOffset,0.501,yOffset)
    chessBoard.add(grid)

    //LETTERS
    const loader = new FontLoader();
    const font = await loader.loadAsync( 'fonts/helvetiker_regular.typeface.json' );
    const geometry = new TextGeometry( 'A', {
        font: font,
        size: 0.5,
        depth: 0.03,
        curveSegments: 12
    } );
    const material = new THREE.MeshStandardMaterial({
        color: 0xffffff
    });

    const textMesh = new THREE.Mesh(
        geometry,
        material
    )
    textMesh.position.set(-8.7,0.5,7.2)
    textMesh.rotation.x = -Math.PI / 2;
    
    for(let i =0;i<8;i++){
        tempTextMesh = u
    }

    chessBoard.add(textMesh)

    return chessBoard
}