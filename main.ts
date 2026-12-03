namespace SpriteKind {
    export const Ball = SpriteKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.setVelocity(0, -50)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.setVelocity(-50, 0)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.setVelocity(50, 0)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.setVelocity(0, 50)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.gameOver(false)
})
let mySprite: Sprite = null
mySprite = sprites.create(assets.image`pacMan`, SpriteKind.Player)
let mySprite2 = sprites.create(assets.image`myImage`, SpriteKind.Enemy)
mySprite2.setPosition(25, 25)
mySprite.setStayInScreen(true)
mySprite2.setStayInScreen(true)
game.onUpdateInterval(1000, function () {
    if (Math.abs(mySprite.x - mySprite2.x) < Math.abs(mySprite.y - mySprite2.y)) {
        if (mySprite2.y > mySprite.y) {
            mySprite2.vy = -35
            mySprite2.vx = 0
        } else {
            mySprite2.vy = 35
            mySprite2.vx = 0
        }
    } else {
        if (mySprite2.x < mySprite.x) {
            mySprite2.vx = 35
            mySprite2.vy = 0
        } else {
            mySprite2.vx = -35
            mySprite2.vy = 0
        }
    }
})
