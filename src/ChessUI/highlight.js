import * as THREE from 'three';

export function highlightValidMoves(squares, validMoves){

    removeHighlights(squares)

    for(const move of validMoves){
        
        const square = squares
            .find(square => findSquare(square, move))

        if(square)
            square.material.color.set(squareIsWhite(square) ? 0x444400 : 0xffffbb)
    }
}

export function removeHighlights(squares){

    for (const square of squares) 
        square.material.color.set(square.userData.startingColor);
    
}

function findSquare(square, move){

    return square.userData.x == move.x && square.userData.y == move.y
}

function squareIsWhite(square){
    return (square.userData.x + square.userData.y) % 2 == 0
}