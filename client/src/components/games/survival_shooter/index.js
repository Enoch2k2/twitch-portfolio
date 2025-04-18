const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const animate = window.requestAnimationFrame
const player = new Player((GAME_WIDTH /2) - 12.5, (GAME_HEIGHT / 2) - 12.5, 25, 25, "blue")
const laserbeams = []

document.addEventListener('keydown', function(event) {
    switch(event.which) {
        case A_KEY:
            player.move('left')
            break
        case D_KEY:
            player.move('right')
            break
        case W_KEY:
            player.move('up')
            break
        case S_KEY:
            player.move('down')
            break
        case SPACEBAR:
            player.fire()
            break
    }
})

document.addEventListener('keyup', function(event) {
    if (event.which == A_KEY || event.which == S_KEY || event.which == W_KEY || event.which == D_KEY) {
        player.moving = false
    }
    
})

function update() {
    laserbeams.forEach(laserbeam => laserbeam.update())
    player.update()
}

function draw() {
    ctx.fillStyle = 'black'
    ctx.fillRect(0, 0, 800, 600)
    laserbeams.forEach(laserbeam => laserbeam.draw())
    player.draw()
}

function gameLoop() {
    update()
    draw()
    animate(gameLoop)
}

function start() {
    animate(gameLoop)
}

start()

