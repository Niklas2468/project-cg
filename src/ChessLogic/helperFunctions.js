import * as THREE from 'three';

export function realToBoard(x,y) {
    const xBoard = (x+9)/2
    const yBoard = -(y-9)/2
    const coords = [xBoard,yBoard]
    return coords
}

export function BoardToReal(x,y) {
    const xReal = 2*x-9
    const yReal = -2*y+9
    const coords = [xReal,yReal]
    return coords
}



