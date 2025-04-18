import Actor from "./actor"

export default class Enemy extends Actor {
  constructor(x, y, width, height, color) {
    super(x, y, width, height, color)
    this.facing = 'up'
    this.speed = 1.5
    this.moving = false
  }

  update() {
  }

  draw() {
    window.ctx.fillStyle = this.color
    window.ctx.fillRect(this.x, this.y, this.width, this.height)
  }
}