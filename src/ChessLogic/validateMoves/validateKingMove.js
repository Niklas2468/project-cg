import * as THREE from 'three';
import { getPieceFromBoard, isEmpty } from '../boardLogic';

export function validateKingMove(board,piece,fromX,fromY,toX,toY,dx,dy){
    
    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) 
        return false;

    if (dx == 0 && dy == 0) 
        return false;

    const target = getPieceFromBoard(board, toX, toY);
    if(target == null || target.color !== piece.color)
        return true
    return false
}