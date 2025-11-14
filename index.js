const $canvas = document.querySelector('canvas');
const $p1Score = document.querySelector('#p1_score')
const $p2Score = document.querySelector('#p2_score')

let width;
let height;
const dpr = window.devicePixelRatio || 1

function resizeCanvas() {
  width = $canvas.clientWidth;
  height = $canvas.clientHeight;
  $canvas.width = width;
  $canvas.height = height;
}

document.addEventListener('resize', resizeCanvas)
resizeCanvas()

const ctx = $canvas.getContext("2d");
// ctx.scale(dpr, dpr)
console.log("width: ", width, "\nheight: ", height)

const moveSpeed = 10;

const scores = {
  p1: 0,
  p2: 0
}

const sizes = {
  x: 10,
  y: 60
}

const coordinates = {
  x1: (30) - (sizes.x / 2),
  y1: (height / 2) - (sizes.y / 2),
  x2: (width -30) - (sizes.x / 2),
  y2: (height / 2) - (sizes.y / 2),
  circleX: (width / 2) - (sizes.x / 2),
  circleY: (height / 2) - (sizes.y / 2),
  ballSpeedX: 10,
  ballSpeedY: 1,
}

const keys = {
  s: false,
  w: false,

  ArrowDown: false,
  ArrowUp: false,
}

function checkBallInPitch() {
  if(coordinates.circleX > $canvas.clientWidth) {
    scores.p2++
    $p2Score.textContent = scores.p2
    restart()
  } else if (coordinates.circleX < 0) {
    scores.p1++
    $p1Score.textContent = scores.p1
    restart()
  }

  if(coordinates.circleY <= 0) {
    ballDirectionY = 'down'
  } else if (coordinates.circleY > $canvas.clientHeight) {
    ballDirectionY = 'up'
  }
}

function restart() {
  coordinates.x1 = (30) - (sizes.x / 2),
  coordinates.y1 = (height / 2) - (sizes.y / 2),
  coordinates.x2 = (width -30) - (sizes.x / 2),
  coordinates.y2 = (height / 2) - (sizes.y / 2),
  coordinates.circleX = (width / 2) - (sizes.x / 2),
  coordinates.circleY = (height / 2) - (sizes.y / 2),
  coordinates.ballSpeedX = 10,
  coordinates.ballSpeedY = 1

  randomBallStart()
}

let ballDirectionX = 'right'
let ballDirectionY = 'up'

function randomBallStart() {
  const randomNumX = Math.random()
  const randomNumY = Math.random()


  if(randomNumX > 0.5) {
    ballDirectionX = 'left'
  } else {
    ballDirectionX = 'right'
  }

  if(randomNumY > 0.5) {
    ballDirectionY = 'up'
  } else {
    ballDirectionY = 'down'
  }
}

function animateBall() {  
   if (ballDirectionX === 'right') {
    coordinates.circleX += coordinates.ballSpeedX; // Mover la bola hacia la derecha
    if (coordinates.circleX >= (coordinates.x2 - 10) && coordinates.y2 <= coordinates.circleY && coordinates.y2 + sizes.y >= coordinates.circleY) { // Comprobar si llegó al borde derecho
      ballDirectionX = 'left'; // Cambiar dirección a la izquierda
    }
  } else if (ballDirectionX === 'left') {
    coordinates.circleX -= coordinates.ballSpeedX; // Mover la bola hacia la izquierda
    if (coordinates.circleX <= (coordinates.x1 + sizes.x) + 10  && coordinates.y1 <= coordinates.circleY && coordinates.y1 + sizes.y >= coordinates.circleY) { // Comprobar si llegó al borde izquierdo
      ballDirectionX = 'right'; // Cambiar dirección a la derecha
    }
  }

  if(ballDirectionY === 'up') {
    coordinates.circleY += coordinates.ballSpeedY
      if (coordinates.circleY >= coordinates.y1 + sizes.y / 2 && coordinates.circleY <= coordinates.y1 + sizes.y) {
      ballDirectionY = 'down';
    }
  } else if ( ballDirectionY === 'down') {
    coordinates.circleY -= coordinates.ballSpeedY
      if (coordinates.circleY <= coordinates.y1 + sizes.y && coordinates.circleY >= coordinates.y1 ) {
        ballDirectionY = 'up'; 
      }
  }

  if(ballDirectionY === 'up' && ballDirectionX === 'right') {
    coordinates.circleY += coordinates.ballSpeedY
      if (coordinates.circleY >= coordinates.y2 + sizes.y / 2 && coordinates.circleY <= coordinates.y2 + sizes.y) {
      ballDirectionY = 'down';
    }
  } else if ( ballDirectionY === 'down' && ballDirectionX === 'left') {
    coordinates.circleY -= coordinates.ballSpeedY
      if (coordinates.circleY <= coordinates.y2 + sizes.y && coordinates.circleY >= coordinates.y2 ) {
        ballDirectionY = 'up'; 
      }
  }

  if(keys.w) {
    coordinates.y1 -= moveSpeed
  } else if (keys.s) {
    coordinates.y1 += moveSpeed
  }

  if(keys.ArrowUp) {
    coordinates.y2 -= moveSpeed
  } else if (keys.ArrowDown) {
    coordinates.y2 += moveSpeed
  }
  
  window.requestAnimationFrame(animateBall)
}

function draw() {
  checkBallInPitch()

  ctx.clearRect(0 , 0, width, height)
  
  ctx.fillStyle = "blue";
  ctx.fillRect(coordinates.x1 ,coordinates.y1, sizes.x, sizes.y);
  
  ctx.fillStyle = "blue";
  ctx.fillRect(coordinates.x2 ,coordinates.y2, sizes.x, sizes.y);
  
  // Dibujar pelota
  ctx.beginPath()
  ctx.strokeStyle = "red"
  ctx.fillStyle = "black"
  ctx.arc(coordinates.circleX, coordinates.circleY, 10, 0, 2 * Math.PI)
  ctx.stroke()
  ctx.fill()
  
  requestAnimationFrame(draw)
}

function busListenerKeyDown() {
  document.addEventListener("keydown", e => {
    e.preventDefault()
    console.log(e.key)
    keys[e.key] = true
    console.log(keys[e.key])
  })
}

function busListenerKeyUp() {
  document.addEventListener("keyup", e => {
    e.preventDefault()
    keys[e.key] = false
    console.log(keys[e.key])
  })
}

function main() {
  randomBallStart()
  draw()
  animateBall()
  busListenerKeyDown()
  busListenerKeyUp()
}

main()
