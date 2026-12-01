import * as THREE from 'three';  

const segments = 64
const base = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.56, 0.0),
    new THREE.Vector2(0.58, 0.03),
    new THREE.Vector2(0.58, 0.13),
    new THREE.Vector2(0.57, 0.14),
    new THREE.Vector2(0.51, 0.16),
    new THREE.Vector2(0.51, 0.18),
    new THREE.Vector2(0.54, 0.18),
];

export function createPawn(material){
    const points = [ 
        //Base
        ...base,
        //Middle
        new THREE.Vector2(0.55, 0.25),
        new THREE.Vector2(0.4, 0.4),
        new THREE.Vector2(0.41, 0.5),
        new THREE.Vector2(0.33, 0.52),
        new THREE.Vector2(0.17, 1.16),
        new THREE.Vector2(0.25, 1.20),
        new THREE.Vector2(0.28, 1.26),
        new THREE.Vector2(0.20, 1.26),
        //Top

        new THREE.Vector2(0.15, 1.28),
        new THREE.Vector2(0.23, 1.33),
        new THREE.Vector2(0.28, 1.43),
        new THREE.Vector2(0.27, 1.58),
        new THREE.Vector2(0.2, 1.68),
        new THREE.Vector2(0.15, 1.71),
        new THREE.Vector2(0.1, 1.73),
        new THREE.Vector2(0.03, 1.745),
        new THREE.Vector2(0, 1.745),
    ];  
    const geometry = new THREE.LatheGeometry( points, segments );
    const lathe = new THREE.Mesh( geometry, material );
    const piece = new THREE.Group();
    piece.add(lathe)
    
    return piece
}

export function createRook(material){
    const points = [ 
        //Base
        ...base.map(p =>new THREE.Vector2(p.x * 1.05, p.y * 1)),
        //Middle
        new THREE.Vector2(0.55, 0.25),
        new THREE.Vector2(0.4, 0.42),
        new THREE.Vector2(0.4, 0.5),
        new THREE.Vector2(0.3, 1.33),
        new THREE.Vector2(0.33, 1.37),
        new THREE.Vector2(0.33, 1.43),
        new THREE.Vector2(0.38, 1.43),
        //Top
        new THREE.Vector2(0.38, 1.73),
        new THREE.Vector2(0.26, 1.73),
        new THREE.Vector2(0.1, 1.53),
        new THREE.Vector2(0.0, 1.53),
    ]; 
    const geometry = new THREE.LatheGeometry( points, segments );
    const lathe = new THREE.Mesh( geometry, material );
    const piece = new THREE.Group();
    piece.add(lathe)
    
    return piece
}

export function createBishop(material){
    const points = [ 
        //Base
        ...base.map(p =>new THREE.Vector2(p.x * 1.05, p.y * 1)),
        //Middle
        new THREE.Vector2(0.55, 0.25),
        new THREE.Vector2(0.4, 0.4),
        new THREE.Vector2(0.41, 0.5),
        new THREE.Vector2(0.33, 0.52),
        new THREE.Vector2(0.17, 1.36),
        new THREE.Vector2(0.29, 1.38),
        new THREE.Vector2(0.3, 1.39),
        new THREE.Vector2(0.3, 1.44),
        new THREE.Vector2(0.29, 1.45),
        new THREE.Vector2(0.26, 1.45),
        new THREE.Vector2(0.26, 1.455),
        new THREE.Vector2(0.27, 1.5),
        new THREE.Vector2(0.22, 1.52),
        new THREE.Vector2(0.22, 1.53),
        new THREE.Vector2(0.24, 1.57),
        //Top
        new THREE.Vector2(0.21, 1.57),
        new THREE.Vector2(0.25, 1.8),
        new THREE.Vector2(0.15, 1.95),
        new THREE.Vector2(0.06, 1.99),
        new THREE.Vector2(0.09, 2.02),
        new THREE.Vector2(0.09, 2.06),
        new THREE.Vector2(0.06, 2.1),
        new THREE.Vector2(0.0, 2.12),
    ]; 
    const geometry = new THREE.LatheGeometry( points, segments );
    const lathe = new THREE.Mesh( geometry, material );
    const piece = new THREE.Group();
    piece.add(lathe)
    
    return piece
}

export function createQueen(material){
    const points = [ 
        //Base
        ...base.map(p =>new THREE.Vector2(p.x * 1.05, p.y * 1)),
        //Middle
        new THREE.Vector2(0.55, 0.25),
        new THREE.Vector2(0.4, 0.4),
        new THREE.Vector2(0.41, 0.5),
        new THREE.Vector2(0.33, 0.52),
        new THREE.Vector2(0.19, 1.66),
        new THREE.Vector2(0.31, 1.68),
        new THREE.Vector2(0.32, 1.69),
        new THREE.Vector2(0.32, 1.74),
        new THREE.Vector2(0.31, 1.75),
        new THREE.Vector2(0.28, 1.75),
        new THREE.Vector2(0.28, 1.755),
        new THREE.Vector2(0.29, 1.8),
        new THREE.Vector2(0.24, 1.82),
        new THREE.Vector2(0.24, 1.83),
        new THREE.Vector2(0.26, 1.87),
        //Top
        new THREE.Vector2(0.23, 1.87),
        new THREE.Vector2(0.3, 2.2),
        new THREE.Vector2(0.25, 2.2),
        new THREE.Vector2(0.26, 2.10),
        new THREE.Vector2(0.2, 2.24),
        new THREE.Vector2(0.06, 2.29),
        new THREE.Vector2(0.09, 2.32),
        new THREE.Vector2(0.09, 2.36),
        new THREE.Vector2(0.06, 2.4),
        new THREE.Vector2(0.0, 2.42),
    ]; 
    const geometry = new THREE.LatheGeometry( points, segments );
    const lathe = new THREE.Mesh( geometry, material );
    const piece = new THREE.Group();
    piece.add(lathe)
    
    return piece
}

export function createKing(material){
    const points = [ 
        //Base
        ...base.map(p =>new THREE.Vector2(p.x * 1.05, p.y * 1)),
        //Middle
        new THREE.Vector2(0.55, 0.25),
        new THREE.Vector2(0.4, 0.4),
        new THREE.Vector2(0.41, 0.5),
        new THREE.Vector2(0.33, 0.52),
        new THREE.Vector2(0.2, 1.76),
        new THREE.Vector2(0.32, 1.78),
        new THREE.Vector2(0.35, 1.79),
        new THREE.Vector2(0.35, 1.84),
        new THREE.Vector2(0.32, 1.85),
        new THREE.Vector2(0.29, 1.85),
        new THREE.Vector2(0.29, 1.855),
        new THREE.Vector2(0.3, 1.9),
        new THREE.Vector2(0.25, 1.92),
        new THREE.Vector2(0.25, 1.93),
        new THREE.Vector2(0.27, 1.97),
        //Top
        new THREE.Vector2(0.24, 1.97),
        new THREE.Vector2(0.35, 2.34),
        new THREE.Vector2(0.35, 2.37),
        new THREE.Vector2(0.31, 2.4),
        new THREE.Vector2(0.15, 2.44),
        new THREE.Vector2(0.07, 2.44),
        new THREE.Vector2(0.09, 2.56),
        new THREE.Vector2(0.06, 2.6),
        new THREE.Vector2(0.0, 2.72),
    ]; 
    const geometry = new THREE.LatheGeometry( points, segments );
    const lathe = new THREE.Mesh( geometry, material );
    const piece = new THREE.Group();
    piece.add(lathe)
    
    return piece
}

export function createKnight(material, rotation){
    const points = [ 
        //Base
        ...base.map(p =>new THREE.Vector2(p.x * 1.05, p.y * 1)),
        //Middle
        new THREE.Vector2(0.55, 0.25),
        new THREE.Vector2(0.4, 0.4),
        new THREE.Vector2(0.41, 0.5),
        new THREE.Vector2(0.33, 0.52),
        new THREE.Vector2(0.0, 0.52),
    ]; 
    //using extrude geomotry on a shape to make the body of the horse
    const shape = new THREE.Shape();

    shape.moveTo(0.0, 0.0,);
    shape.lineTo(0.6, 0.0);
    shape.lineTo(0.7, 0.4);
    shape.lineTo(0.40, 0.8);
    shape.lineTo(0.52, 1.0);

    shape.lineTo(0.62, 1.1);
    shape.lineTo(0.70, 0.9);
    shape.lineTo(0.8, 1.0);

    shape.lineTo(0.9, 1.25);
    shape.lineTo(0.55, 1.35);
    shape.lineTo(0.22, 1.45);
    shape.lineTo(0.10, 1.40);
    
    shape.lineTo(-0.05, 1.50);
    shape.lineTo(-0.15, 1.35);
    shape.lineTo(-0.15, 0.90);
    shape.lineTo(-0.15, 0.50);
    shape.lineTo(0.0, 0);

    const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: 0.38,
        bevelEnabled: true,
        bevelSegments: 1,
        bevelSize: 0.03,
        bevelThickness: 0.03
    });
    geometry.translate(-0.3,-0.74,-0.2)


    //combine base of piece with body of the piece
    const horse = new THREE.Mesh(geometry, material);
    horse.position.set(0, 1.28, 0);
    horse.rotateY(rotation/4*Math.PI)

    const basee = new THREE.Mesh(new THREE.LatheGeometry(points, segments), material);

    const piece = new THREE.Group();
    piece.add(basee);
    piece.add(horse);

    return piece;
} 