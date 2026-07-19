import * as THREE from 'three';
import { validateMove } from './validateMove';
import {realToBoard, BoardToReal} from './helperFunctions.js';

export function movePiece(board,piece,toX,toY,pieces) {
    
    //check if move is valid
    const xFrom = piece.boardX
    const yFrom = piece.boardY
    if (validateMove(board, piece, xFrom, yFrom, toX, toY) == false){
        return false
    }

    //remove oponent piece
    const target = getPieceFromBoard(board, toX, toY);
    if (target) {
        target.mesh.parent.remove(target.mesh);
        const index = pieces.indexOf(target)
        pieces.splice(index,1)
    }
        


    //move piece there
    const coords = BoardToReal(toX,toY)
    const xReal = coords[0]
    const yReal = coords[1]
    piece.mesh.position.set(xReal,1,yReal)



    //update board state
    board[yFrom - 1][xFrom - 1] = null;
    board[toY - 1][toX - 1] = piece;

    //update piece that moved
    piece.boardX = toX;
    piece.boardY = toY;
    piece.hasMoved = true;



    return true
}

export function getPieceFromBoard(board, x, y){
    return board[y-1][x-1]
}

export function isEmpty(board, x, y){
    return getPieceFromBoard(board, x, y) == null
}

//Ich habe diese Funktion mithilfe von KI generieren lassen,
//weil ich das selber nicht implementieren konnte.
export function isPathClear(board, fromX, fromY, toX, toY) {

    const stepX = Math.sign(toX - fromX);
    const stepY = Math.sign(toY - fromY);

    let x = fromX + stepX;
    let y = fromY + stepY;

    while (x !== toX || y !== toY) {
        if (!isEmpty(board, x, y)) {
            return false;
        }

        x += stepX;
        y += stepY;
    }

    return true;
}
