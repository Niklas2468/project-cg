import * as THREE from 'three';
import { getPieceFromBoard, isEmpty } from '../boardLogic';

export function validatePawnMove(board,piece,fromX,fromY,toX,toY,dx,dy){
    
    const aheadOfPawn = (piece.color == "white") ? 1 : -1;

    if (isEmpty(board, toX, toY) 
        && dx == 0 
        && dy == aheadOfPawn
    ) return true

    if (isEmpty(board, toX, toY) 
        && dx == 0 
        && dy == 2*aheadOfPawn 
        && piece.hasMoved == false
    ) return true

    if (!isEmpty(board, toX, toY) 
        && (dx == 1 || dx == -1) 
        && dy == aheadOfPawn 
        && getPieceFromBoard(board, toX, toY).color != piece.color
    ) return true

    return false;
}