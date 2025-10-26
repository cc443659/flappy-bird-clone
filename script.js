const gameViewport = document.getElementById("gameViewport");
gameViewport.width = 1000
gameViewport.width = 1000

const ctx = gameViewport.getContext("2d");

const pipes = [];
const pipeGap = 250;
const pipeWidth = 100;
let score = 0;
let isGameOver = false;
let attempts = 0;

const pipeImg = new Image()
pipeImg.src = 'assets/pipe.webp'

function randomNumber(min, max) {
    return Math.random() * (max - min) + min;
}

pigeonImg = new Image()
pigeonImg.src = 'assets/pigeon.webp'

const pigeon = {
        scale: 0.85,
        x: 100,
        y: (gameViewport.height / 2) - 85,
        velocity: 0.8,
        gravity: 0.67,
        lift: 24,
    }

function drawPigeon() {
    ctx.drawImage(pigeonImg, pigeon.x, pigeon.y);
}

<<<<<<< Updated upstream
// commit for previous history deletion
=======
function bgScroll() {
    let imgWidth = 0
    let scrollSpeed = 0.5

    function loop() {

        bg = new Image()
        bg.src = 'assets/background.webp'

        ctx.drawImage(bg, imgWidth, 0)
        ctx.drawImage(bg, (imgWidth - gameViewport.width), 0)

        imgWidth += scrollSpeed

        if (imgWidth == gameViewport.width) {
            imgWidth = 0;
        }

        window.requestAnimationFrame(loop)
    }

    loop();
}


function pigeonAnim() {
    let frameWidth = 120
    let frameCount = 0

    function loop() {

        pigeonSpritesheet = new Image()
        pigeonSpritesheet.src = 'assets/pigeon-spritesheet-extended-fps.webp'

        ctx.drawImage(
            pigeonSpritesheet,
            frameWidth * frameCount,
            0,
            frameWidth,
            pigeonSpritesheet.height,
            pigeon.x,
            pigeon.y,
            frameWidth * pigeon.scale,
            pigeonSpritesheet.height * pigeon.scale
        )

        frameCount += 1

        if (frameCount > pigeonSpritesheet.width / frameWidth) {
            frameCount = 0;
        }

        window.requestAnimationFrame(loop)


    }

    loop();
}


function pressPlay() {
    document.getElementById('pressPlay').style = 'display: none;'
    document.getElementById("gameViewport").removeEventListener("click", pressPlay)
    gameLoop()
}

function gameLoop() {
    function jump() {
        i = 0
        let id1 = setInterval(() => {
            jumpDistance = 55
            decY = pigeon.y - ((jumpDistance / 50) + pigeon.velocity * pigeon.gravity)
            pigeon.y += decY

            i++

            pigeon.velocity += 0.23
            if (++iteration >= jumpingDistance) {
                // fall();
                clearInterval(id1);
            }
            // if (pigeon.y >= gameViewport.height) {
            //     clearRect(gameViewport.width, gameViewport.height)
            //     window.onload.call(window.onload)
            //     console.log("huh")
            //     return
            // }
        }, 1.9)
    }
    // function jump() {
    //     jumpDistance = 55
    //     let id = setInterval(() => {
    //         incY = (jumpDistance + pigeon.velocity * pigeon.gravity)
    //         pigeon.y -= incY
    //         jumpDistance += 2.89
    //         // if (pigeon.y >= gameViewport.height) {
    //         //     clearInterval(id);
    //         //     clearRect(gameViewport.width, gameViewport.height)
    //         //     window.onload.call(window.onload)
    //         //     console.log("huh")
    //         //     return
    //         // }
    //         clearInterval(id);
    //     }, 1.9)
    // }
    document.getElementById("gameViewport").addEventListener("click", jump)
}


// main program
window.onload = function() {
    bgScroll()
    pigeonAnim()
    document.getElementById("gameViewport").addEventListener("click", pressPlay)
};
>>>>>>> Stashed changes
