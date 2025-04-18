import { A_KEY, D_KEY, W_KEY, S_KEY, SPACEBAR, animate, GAME_HEIGHT, GAME_WIDTH } from "./globals"
import Player from "./player"
import Enemy from './enemy'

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
        window.enemies.forEach(enemy => enemy.update())
        window.player.update()
    }
    
    draw() {
        window.ctx.fillStyle = 'black'
        window.ctx.fillRect(0, 0, 800, 600)
        window.enemies.forEach(enemy => enemy.draw())
        window.laserbeams.forEach(laserbeam => laserbeam.draw())
        window.player.draw()
    }

    gameLoop() {
        this.update()
        this.draw()
        this.animateId = animate(this.gameLoop.bind(this))
    }

    setupXLocations(count, y) {
        // count == 24
        let locations = []
        for(let i = 0; i < count; i++) {
            const location = { x: i * 25, y: y, enemy: null }
            locations.push(location)
        }
        return locations
    }
    setupYLocations(count, x) {
        let locations = []
        for(let i = 0; i < count; i++) {
            const location = { x: x, y: i * 25, enemy: null }
            locations.push(location)
        }
        return locations
    }

    setupSpawnLocations() {
        // 2d dimensional: [[Top Locations], [Right Locations], [Bottom Locations], [Left Locations]]
        // {x: 0, y: 0, enemy: null | enemy }
        let xLocationTotal = GAME_WIDTH / 25
        let yLocationTotal = GAME_HEIGHT / 25
        const topLocations = this.setupXLocations(xLocationTotal, 0)
        const bottomLocations = this.setupXLocations(xLocationTotal, GAME_HEIGHT - 25)
        const leftLocations = this.setupYLocations(yLocationTotal, 0)
        const rightLocations = this.setupYLocations(yLocationTotal, GAME_WIDTH - 25)

        this.spawnLocations = [topLocations, bottomLocations, leftLocations, rightLocations]
    }

    spawnEnemy() {
        const randomIndex = Math.floor(Math.random() * this.spawnLocations.length)
        const spawnLocationSide = this.spawnLocations[randomIndex]
        // TODO: fix issue if there are no availableLocations
        const availableLocations = spawnLocationSide.filter(location => !location.enemy)
        const randomLocationIndex = Math.floor(Math.random() * availableLocations.length)
        const location = availableLocations[randomLocationIndex]
        const index = spawnLocationSide.indexOf(location)
        const loc = spawnLocationSide[index]
        loc.enemy = new Enemy(loc.x, loc.y, 25, 25, "red")
        if(window.enemies.includes(loc.enemy)) {
            debugger
        }
        window.enemies.push(loc.enemy)
        if(window.enemies.length < 24) {
            window.setTimeout(this.spawnEnemy.bind(this), this.enemyDelay)
        }
    }

    sortGlobalEnemies() {
        return window.enemies.sort((x, y) => x.x - y.x)
    }
    
    sortSpawnLocations() {
        return this.spawnLocations.sort((x, y) => x.x - y.x)
    }

    start() {
        window.canvas = document.querySelector('canvas')
        window.ctx = canvas.getContext('2d')
        window.player = new Player((GAME_WIDTH /2) - 12.5, (GAME_HEIGHT / 2) - 12.5, 25, 25, "blue")
        window.enemies = []
        window.laserbeams = []
        this.enemyDelay = 500
        this.initializeControls()
        this.setupSpawnLocations()
        window.setTimeout(this.spawnEnemy.bind(this), this.enemyDelay)
        this.animateId = animate(this.gameLoop.bind(this))
    }

    end() {
        delete window.canvas
        delete window.ctx
        delete window.player
        delete window.laserbeams
        delete window.enemies
        window.cancelAnimationFrame(this.animateId)
        document.removeEventListener('keydown', this.keyDownEvent)
        document.removeEventListener('keyup', this.keyUpEvent)
    }
}
