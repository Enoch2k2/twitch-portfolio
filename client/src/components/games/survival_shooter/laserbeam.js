import { GAME_HEIGHT, GAME_WIDTH } from "./globals"

export default class Laserbeam {
    constructor(x, y, height, width, color, facing) {
        this.x = x
        this.y = y
        this.height = height
        this.width = width
        this.color = color
        this.facing = facing
        this.speed = 3
    }

    validMove() {
        if(this.facing == 'up' && this.y + this.height > 0) {
            return true
        } else if (this.facing == 'down' && this.y < GAME_HEIGHT) {
            return true
        } else if (this.facing == "left" && this.x + this.width > 0) {
            return true
        } else if (this.facing == "right" && this.x < GAME_WIDTH) {
            return true
        }
    }

    update() {
        if(this.validMove()) {
            if(this.facing == 'up') {
                this.y -= this.speed
            } else if (this.facing == 'down') {
                this.y += this.speed
            } else if (this.facing == 'left') {
                this.x -= this.speed
            } else if (this.facing == 'right') {
                this.x += this.speed
            }
        } else {
            let idx = window.laserbeams.indexOf(this)
            window.laserbeams.splice(idx, 1)
        }
    }

    draw() {
        window.ctx.fillStyle = this.color
        window.ctx.fillRect(this.x, this.y, this.width, this.height)
    }
}