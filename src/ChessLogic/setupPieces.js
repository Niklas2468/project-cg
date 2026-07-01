import * as THREE from 'three';
import {createPawn, createRook, createBishop, createQueen, createKing, createKnight} from '../Meshes/pieces.js';
import {realToBoardCoordinates} from './helperFunctions.js';

export function setupPieces(textureLoader, scene) {
    
    const pieces = [] 

    const lightWoodTexture = textureLoader.load(
        '/textures/wood_table.jpg'
    );
    lightWoodTexture.wrapS = THREE.RepeatWrapping;
    lightWoodTexture.wrapT = THREE.RepeatWrapping;
    lightWoodTexture.repeat.set(1, 2);

    const materialWhite = new THREE.MeshStandardMaterial({
        map: lightWoodTexture,
        color: 0xffffdd,
        roughness: 0.3,
        metalness: 0.5,
    });

    const materialBlack = new THREE.MeshPhysicalMaterial({
        color: 0x1111111,
        roughness: 0.1,
        metalness: 0.1,
        clearcoat: 0.6,
        clearcoatRoughness: 0.4
    });

    function createPiece(mesh, type, color, x, y){
        const coords = realToBoardCoordinates(x,y)
        x = coords[0]
        y = coords[1]  
        mesh.position.set(x,1,y);

        const pieceData = {
            mesh,
            type,
            color,
            boardX: x,
            boardY: y,
        };
        mesh.userData.pieceData = pieceData;
        pieces.push(pieceData)

    
    }
    //Pieces
    for(let i=1;i<9;i++){
        createPiece(createPawn(materialWhite), "pawn", "white", i, 2)
    }
    for(let i=1;i<9;i++){
        createPiece(createPawn(materialBlack), "pawn", "black", i, 7)
    }

    createPiece(createRook(materialWhite), "rook", "white", 1, 1)
    createPiece(createRook(materialWhite), "rook", "white", 8, 1)
    createPiece(createRook(materialBlack), "rook", "black", 1, 8)
    createPiece(createRook(materialBlack), "rook", "black", 8, 8)
    
    createPiece(createBishop(materialWhite), "bishop", "white", 3, 1)
    createPiece(createBishop(materialWhite), "bishop", "white", 6, 1)
    createPiece(createBishop(materialBlack), "bishop", "black", 3, 8)
    createPiece(createBishop(materialBlack), "bishop", "black", 6, 8)

    createPiece(createQueen(materialWhite), "queen", "white", 4, 1)
    createPiece(createQueen(materialBlack), "queen", "black", 4, 8)

    createPiece(createKing(materialWhite), "king", "white", 5, 1)
    createPiece(createKing(materialBlack), "king", "black", 5, 8)

    createPiece(createKnight(materialWhite,90), "knight", "white", 2, 1)
    createPiece(createKnight(materialWhite,90), "knight", "white", 7, 1)
    createPiece(createKnight(materialBlack,-90), "knight", "black", 2, 8)
    createPiece(createKnight(materialBlack,-90), "knight", "black", 7, 8)


    return pieces
}
