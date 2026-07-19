import * as THREE from 'three';
import { getPieceFromBoard, isEmpty } from '../boardLogic';

export function validateKnightMove(board,piece,fromX,fromY,toX,toY,dx,dy){
    
    if (!(dx == 2 && dy == 1 || dx == 1 && dy == 2))
        return false


    const target = getPieceFromBoard(board, toX, toY);
    if(target == null || target.color !== piece.color)
        return true
    return false
}