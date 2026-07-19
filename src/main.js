import * as THREE from 'three';
import { TrackballControls } from 'three/addons/controls/TrackballControls.js';
import { createTable } from './Meshes/table.js';
import { createChessBoard } from './Meshes/chessBoard.js';
import { createPawn } from './Meshes/pieces.js';
import { movePiece } from './ChessLogic/boardLogic.js';
import { setupPieces } from './ChessUI/setupPieces.js';
import { getValidMoves } from './ChessLogic/validateMove.js';
import { highlightValidMoves, removeHighlights } from './ChessUI/highlight.js';

main();

async function main() {  
    // create context
    const canvas = document.querySelector("#c");
    const gl = new THREE.WebGLRenderer({
        canvas,
        antialias: true
    });
    gl.shadowMap.enabled = true;

    // create camera
    const angleOfView = 65;
    const aspectRatio = canvas.clientWidth / canvas.clientHeight;
    const nearPlane = 0.1;
    const farPlane = 100;
    const camera = new THREE.PerspectiveCamera(
        angleOfView,
        aspectRatio,
        nearPlane,
        farPlane
    );
    camera.position.set(-4, 4, 4);
    //camera.lookAt(scene.position);
    var trackballControls = new TrackballControls(camera,gl.domElement);

    // create the scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0.5, 0.5, 0.5);


    // Objects
    const textureLoader = new THREE.TextureLoader();

    const table = createTable(textureLoader);
    scene.add(table);
    
    const {chessBoard, squares} = await createChessBoard(textureLoader);
    scene.add(chessBoard);


    const {pieces, board} = setupPieces(textureLoader);

    for (const piece of pieces) {
       scene.add(piece.mesh);
    }

    
 

    //LIGHTS
    const color = 0xffffff;
    const intensity = 0.9;
    const light = new THREE.DirectionalLight(color, intensity);
    light.target = table;
    light.position.set(-4, 4, -4);
    light.castShadow = true;
    scene.add(light);
    scene.add(light.target);



    const ambientColor = 0xffffff;
    const ambientIntensity = 0.8;
    const ambientLight = new THREE.AmbientLight(ambientColor, ambientIntensity);
    scene.add(ambientLight);

    //INTERACTION
    const raycaster = new THREE.Raycaster();
    let selectedPiece = null;
    gl.domElement.addEventListener('mousedown', onMouseDown);

    function onMouseDown(event){
        const coords = new THREE.Vector2(
            (event.clientX / gl.domElement.clientWidth) * 2 - 1,
            -((event.clientY / gl.domElement.clientHeight) * 2 - 1),
        );

        raycaster.setFromCamera(coords, camera)


        const pieceMeshes = pieces.map(piece => piece.mesh);

        const pieceIntersections = raycaster.intersectObjects(pieceMeshes, true);
        if (pieceIntersections.length > 0) {

            let mesh = pieceIntersections[0].object;
            mesh = mesh.parent;

            selectedPiece = mesh.userData.pieceData;
            const validMoves = getValidMoves(board, selectedPiece)
            highlightValidMoves(squares, validMoves);
            
            return
        }
        const squareIntersections = raycaster.intersectObjects(squares);

        if (squareIntersections.length > 0 && selectedPiece) {

            const square = squareIntersections[0].object;

            movePiece(board, selectedPiece, square.userData.x, square.userData.y, pieces);
            removeHighlights(squares)
            selectedPiece = null;
        }
    }

    // DRAW
    function draw(time){
        
        trackballControls.update();
        time *= 0.001;

        if (resizeGLToDisplaySize(gl)) {
            const canvas = gl.domElement;
            camera.aspect = canvas.clientWidth / canvas.clientHeight;
            
            camera.updateProjectionMatrix();
        }

        gl.render(scene, camera);
        requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
}

// UPDATE RESIZE
function resizeGLToDisplaySize(gl) {
    const canvas = gl.domElement;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const needResize = canvas.width != width || canvas.height != height;
    if (needResize) {
        gl.setSize(width, height, false);
    }
    return needResize;
}