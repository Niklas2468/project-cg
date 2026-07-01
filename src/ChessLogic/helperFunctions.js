import * as THREE from 'three';

export function movePiece(piece,x,y) {
    const coords = realToBoardCoordinates(x,y)
    x = coords[0]
    y = -coords[1]
    piece.mesh.position.set(x,1,y)
}

export function realToBoardCoordinates(x,y) {
    x = 2*x-9
    y = -2*y+9
    const coordinate = [x,y]
    return coordinate
}