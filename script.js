const pressPlayBtn = document.getElementById("pressPlay");

// game viewport config
const gameViewport = document.getElementById("gameViewport");
gameViewport.width = 1000
gameViewport.height = 1000
const ctx = gameViewport.getContext("2d");

// pipe config
const pipes = [];
const pipeGap = 250;
const pipeWidth = 100;
const pipeImg = new Image();
pipeImg.src = 'assets/pipe.webp';

// score related config
let score = 0;
let isGameOver = false;
let attempts = 0;

// pigeon config
const pigeon = {
    scale: 0.85,
    x: 125,
    y: (gameViewport.height / 2) - 85,
    velocity: 0.68,
    gravity: 1.5,
    lift: 24,
}
pigeonImg = new Image();
pigeonImg.src = 'assets/pigeon.webp';

function randomInt(min, max) {
    return Math.random() * (max - min) + min;
}

function drawPigeon() {
    ctx.drawImage(pigeonImg, pigeon.x, pigeon.y);
}

function bgScroll() {
    let imgWidth = 0
    let scrollSpeed = 0.55
    
    bgImg = new Image()
    bgImg.src = 'assets/background.webp'

    function loop() {

        ctx.drawImage(bgImg, (imgWidth + gameViewport.width), 0);
        ctx.drawImage(bgImg, imgWidth, 0);

        imgWidth -= scrollSpeed;

        if (imgWidth <= -(gameViewport.width)) {
            imgWidth = 0;
        }

        window.requestAnimationFrame(loop);
    }

    loop();
}


function pigeonAnim() {
    let frameWidth = 120;
    let frameCount = 0;
    
    function loop() {
        pigeonSpritesheet = new Image();
        pigeonSpritesheet.src = 'assets/pigeon-spritesheet-extended-fps.webp';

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
        );

        frameCount += 1;

        if (frameCount >= pigeonSpritesheet.width / frameWidth) {
            frameCount = 0;
        }

        window.requestAnimationFrame(loop)

    }

    loop();
}


function pressPlay() {
    pressPlayBtn.style = 'display: none;';
    pressPlayBtn.removeEventListener("click", pressPlay);
    gameLoop();
}

function gameLoop() {
    let yVelocity = 0;
    function gravity() {
        // looks out for click
        document.getElementById("gameViewport").addEventListener("click", () => {
            yVelocity = 17.5;
        });
        // limits falling speed
        if (yVelocity >= -22.5) {
            yVelocity -= pigeon.velocity;
        }
        // makes the pigeon fall
        pigeon.y -= yVelocity;

        // detects collision against borders of game viewport
        if (pigeon.y - pigeon.scale <= 0 || pigeon.y - pigeon.scale >= gameViewport.height) {
            clearInterval(loop)
            ctx.clearRect(gameViewport.width, gameViewport.height, gameViewport.width, gameViewport.height)
            console.log("huh")
            preGame();
            return
        }
    }

    let loop = setInterval(gravity, 15)
}


function preGame() {
    bgScroll()
    pigeonAnim()
    pigeon.y = (gameViewport.height / 2) - 85;
    pressPlayBtn.style = "display: flex;";
    pressPlayBtn.addEventListener("click", pressPlay)
}

// main program
window.onload = preGame();
