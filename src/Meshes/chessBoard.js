import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { createBoard } from './board.js';

export async function createChessBoard(textureLoader) { 

    let squares = []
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
            const squareGeometry = new THREE.BoxGeometry(
                squareWidth,
                squareHeight,
                0.5
            );
            
            //decide square color
            const squareIsEven = (i+j)%2 == 0;
            const squareMaterial = new THREE.MeshStandardMaterial({ 
                color: squareIsEven ? 0xffffff : 0x000000 
            });

            const square = new THREE.Mesh(squareGeometry, squareMaterial);

            //position square
            square.position.set(size*i,0,size*j)
            square.rotation.x = -Math.PI / 2;

            square.userData.x = i+1;
            square.userData.y = 8-j;

            //this is used when squares are highlighted
            square.userData.startingColor = squareIsEven ? 0xffffff : 0x000000;

            squares.push(square);

            grid.add(square);
        }
    }

    const xOffset = -7
    const yOffset = -7
    grid.position.set(xOffset,0.01,yOffset)
    chessBoard.add(grid)

    //LETTERS
    const letters = 'ABCDEFGH'
    const loader = new FontLoader();
    const font = await loader.loadAsync( 'fonts/helvetiker_regular.typeface.json' );

    function makeText(letter,font,x,y,flip){
        const geometry = new TextGeometry( letter, {
            font: font,
            size: 0.4,
            depth: 0.02,
            curveSegments: 12
        } );
        geometry.center();

        const material = new THREE.MeshStandardMaterial({color: 0xffffff});

        const textMesh = new THREE.Mesh(
            geometry,
            material
        )
        
        textMesh.position.set(x,0.25,y)
        textMesh.rotation.x = -Math.PI / 2;
        if(flip == true){
            textMesh.rotation.z = Math.PI;    
        }

        return textMesh
    }     

    const letterXPos = -8.5
    const letterYPos = 7
    for(let i = 0;i<8;i++){
        chessBoard.add(makeText(
            letters[i],
            font,
            letterXPos,
            7-2*i
        ))
    }
    for(let i = 0;i<8;i++){
        chessBoard.add(makeText(
            letters[i],
            font,
            -letterXPos,
            letterYPos-2*i,
            true
        ))
    }
    for(let i = 0;i<8;i++){
        chessBoard.add(makeText(
            String(i+1),
            font,
            -letterYPos+2*i,
            -letterXPos,
        ))
    }
    for(let i = 0;i<8;i++){
        chessBoard.add(makeText(
            String(i+1),
            font,
            -letterYPos+2*i,
            letterXPos,
            true
        ))
    }
   


    return {chessBoard, squares}
}