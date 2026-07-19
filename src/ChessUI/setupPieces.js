import * as THREE from 'three';
import {createPawn, createRook, createBishop, createQueen, createKing, createKnight} from '../Meshes/pieces.js';
import {realToBoard, BoardToReal} from '../ChessLogic/helperFunctions.js';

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

    const board = []

    for(let i=0;i<8;i++){
        board[i] = []
        for(let j=0;j<8;j++){
            board[i][j] = null
        }
    }

    function createPiece(mesh, type, color, x, y, board){

        const coords = BoardToReal(x,y)
        const xReal = coords[0]
        const yReal = coords[1]  
        mesh.position.set(xReal,1,yReal);
        const hasMoved = false
        
        const pieceData = {
            mesh,
            type,
            color,
            boardX: x,
            boardY: y,
            hasMoved
        };
        board[y-1][x-1] = pieceData

        mesh.userData.pieceData = pieceData;
        pieces.push(pieceData)
    }

    //Pieces
    for(let i=1;i<9;i++){
        createPiece(createPawn(materialWhite), "pawn", "white", i, 2, board)
    }
    for(let i=1;i<9;i++){
        createPiece(createPawn(materialBlack), "pawn", "black", i, 7, board)
    }

    createPiece(createRook(materialWhite), "rook", "white", 1, 1, board)
    createPiece(createRook(materialWhite), "rook", "white", 8, 1, board)
    createPiece(createRook(materialBlack), "rook", "black", 1, 8, board)
    createPiece(createRook(materialBlack), "rook", "black", 8, 8, board)
    
    createPiece(createBishop(materialWhite), "bishop", "white", 3, 1, board)
    createPiece(createBishop(materialWhite), "bishop", "white", 6, 1, board)
    createPiece(createBishop(materialBlack), "bishop", "black", 3, 8, board)
    createPiece(createBishop(materialBlack), "bishop", "black", 6, 8, board)

    createPiece(createQueen(materialWhite), "queen", "white", 4, 1, board)
    createPiece(createQueen(materialBlack), "queen", "black", 4, 8, board)

    createPiece(createKing(materialWhite), "king", "white", 5, 1, board)
    createPiece(createKing(materialBlack), "king", "black", 5, 8, board)

    createPiece(createKnight(materialWhite,90), "knight", "white", 2, 1, board)
    createPiece(createKnight(materialWhite,90), "knight", "white", 7, 1, board)
    createPiece(createKnight(materialBlack,-90), "knight", "black", 2, 8, board)
    createPiece(createKnight(materialBlack,-90), "knight", "black", 7, 8, board)


    return {pieces, board}
}
