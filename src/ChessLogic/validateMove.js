import * as THREE from 'three';
import { validatePawnMove } from './validateMoves/validatePawnMove';
import { validateBishopMove } from './validateMoves/validateBishopMove';
import { validateRookMove } from './validateMoves/validateRookMove';
import { validateQueenMove } from './validateMoves/validateQueenMove';
import { validateKingMove } from './validateMoves/validateKingMove';
import { validateKnightMove } from './validateMoves/validateKnightMove';

export function validateMove(board,piece,fromX,fromY,toX,toY) {
    const dxPawn = toX - fromX
    const dyPawn = toY - fromY
    const dx = Math.abs(dxPawn)
    const dy = Math.abs(dyPawn)
    const type = piece.type

    switch(type){
        case "pawn":
            return validatePawnMove(board,piece,fromX,fromY,toX,toY,dxPawn,dyPawn)
        case "bishop":
            return validateBishopMove(board,piece,fromX,fromY,toX,toY,dx,dy)
        case "rook":
            return validateRookMove(board,piece,fromX,fromY,toX,toY,dx,dy)
        case "queen":
            return validateQueenMove(board,piece,fromX,fromY,toX,toY,dx,dy)            
        case "king":
            return validateKingMove(board,piece,fromX,fromY,toX,toY,dx,dy) 
        case "knight":
            return validateKnightMove(board,piece,fromX,fromY,toX,toY,dx,dy)            
    }
}   

export function getValidMoves(board, piece) {

    const validMoves = [];

    for(let y=1; y<9; y++){
        for(let x=1; x<9; x++){
            
            if(validateMove(board,piece,piece.boardX,piece.boardY,x,y)){
                validMoves.push({x,y})
            }
        }
    }

    return validMoves;
}

