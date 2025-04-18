import { A_KEY, D_KEY, W_KEY, S_KEY, SPACEBAR, animate, GAME_HEIGHT, GAME_WIDTH } from "./globals"
import Player from "./player"

export default class Game {
    keyDownEvent(event) {
        switch(event.which) {
            case A_KEY:
                window.player.move('left')
                break
            case D_KEY:
                window.player.move('right')
                break
            case W_KEY:
                window.player.move('up')
                break
            case S_KEY:
                window.player.move('down')
                break
            case SPACEBAR:
                window.player.fire()
                break
        }
    }

    keyUpEvent(event) {
        if (event.which == A_KEY || event.which == S_KEY || event.which == W_KEY || event.which == D_KEY) {
            window.player.moving = false
        }
    }

    initializeControls() {
        this.keyDownEvent = this.keyDownEvent.bind(this)
        this.keyUpEvent = this.keyUpEvent.bind(this)
        document.addEventListener('keydown', this.keyDownEvent)
        document.addEventListener('keyup', this.keyUpEvent)
    }

    update() {
        window.laserbeams.forEach(laserbeam => laserbeam.update())
        window.player.update()
    }
    
    draw() {
        window.ctx.fillStyle = 'black'
        window.ctx.fillRect(0, 0, 800, 600)
        window.laserbeams.forEach(laserbeam => laserbeam.draw())
        window.player.draw()
    }

    gameLoop() {
        this.update()
        this.draw()
        this.animateId = animate(this.gameLoop.bind(this))
    }

    start() {
        window.canvas = document.querySelector('canvas')
        window.ctx = canvas.getContext('2d')
        window.player = new Player((GAME_WIDTH /2) - 12.5, (GAME_HEIGHT / 2) - 12.5, 25, 25, "blue")
        window.laserbeams = []
        this.initializeControls()
        this.animateId = animate(this.gameLoop.bind(this))
    }

    end() {
        delete window.canvas
        delete window.ctx
        delete window.player
        delete window.laserbeams
        window.cancelAnimationFrame(this.animateId)
        document.removeEventListener('keydown', this.keyDownEvent)
        document.removeEventListener('keyup', this.keyUpEvent)
    }
}
