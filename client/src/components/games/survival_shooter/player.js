import Laserbeam from "./laserbeam"

import { GAME_HEIGHT, GAME_WIDTH } from "./globals"

export default class Player {
    constructor(x, y, width, height, color) {
        this.x = x
        this.y = y
        this.width = width
        this.height = height
        this.color = color
        this.facing = 'up'
        this.speed = 1.5
        this.moving = false
        this.fireRate = 250
        this.canFire = true
    }

    move(direction) {
        this.facing = direction
        this.moving = true
    }

    validMove() {
        if(this.facing == 'up' && this.y > 0) {
            return true
        } else if (this.facing == 'down' && this.y < (GAME_HEIGHT - player.height)) {
            return true
        } else if (this.facing == 'left' && this.x > 0) {
            return true
        } else if (this.facing == 'right' && this.x < (GAME_WIDTH - player.width)) {
            return true
        }
    }

    fire() {
        // create a laserbeam based off of position of the player
        if(this.canFire) {
            if(this.facing == "up") {
                const laserbeam = new Laserbeam(this.x + (this.width / 2) - 1.5, this.y - 10 - 2, 10, 3, 'green', this.facing)
                window.laserbeams.push(laserbeam)
            } else if (this.facing == "down") {
                const laserbeam = new Laserbeam(this.x + (this.width / 2) - 1.5, this.y + player.height + 2, 10, 3, 'green', this.facing)
                window.laserbeams.push(laserbeam)
            } else if (this.facing == 'left') {
                const laserbeam = new Laserbeam(this.x - 10 - 2, this.y + (this.height / 2) - 1.5, 3, 10, 'green', this.facing)
                window.laserbeams.push(laserbeam)
            } else if (this.facing == 'right') {
                const laserbeam = new Laserbeam(this.x + player.width + 2, this.y + (this.height / 2) - 1.5, 3, 10, 'green', this.facing)
                window.laserbeams.push(laserbeam)
            }

            this.canFire = false
            
            setTimeout(() => this.canFire = true, this.fireRate)
        }
    }

    update() {
        if(this.moving && this.validMove()) {
            if(this.facing == 'up') {
                this.y -= this.speed
            } else if (this.facing == 'down') {
                this.y += this.speed
            } else if (this.facing == 'left') {
                this.x -= this.speed
            } else if (this.facing == 'right') {
                this.x += this.speed
            }
        }
    }

    draw() {
        window.ctx.fillStyle = this.color
        window.ctx.fillRect(this.x, this.y, this.width, this.height)
    }
}