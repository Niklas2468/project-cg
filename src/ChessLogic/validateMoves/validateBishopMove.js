import * as THREE from 'three';
import { getPieceFromBoard, isEmpty } from '../boardLogic';
import { isPathClear } from '../boardLogic';

export function validateBishopMove(board,piece,fromX,fromY,toX,toY,dx,dy){
    
    if ( !(dx == dy ||dx == -dy)
    ) return false

    if (!isPathClear(board, fromX, fromY, toX, toY)) {
        return false;
    }

    const target = getPieceFromBoard(board, toX, toY);
    if(target == null || target.color !== piece.color)
        return true
    return false
}
