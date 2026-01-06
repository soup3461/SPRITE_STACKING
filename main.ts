let obj = SpriteKind.create()
let l9 = sprites.create(assets.image`floor`, obj)
l9.y += 1
let l10 = sprites.create(assets.image`L1`, obj)
l10.y += 2
let l11 = sprites.create(assets.image`L2`, obj)
l11.y += 3
let l12 = sprites.create(assets.image`L2`, obj)
l12.y += 4
let l0 = sprites.create(assets.image`floor`, obj)
let l1 = sprites.create(assets.image`L1`, obj)
l1.y -= 1
let l2 = sprites.create(assets.image`L2`, obj)
l2.y -= 2
let l3 = sprites.create(assets.image`L3`, obj)
l3.y -= 3
let l4 = sprites.create(assets.image`L4`, obj)
l4.y -= 4
let l5 = sprites.create(assets.image`L5`, obj)
l5.y -= 5
let l6 = sprites.create(assets.image`L6`, obj)
l6.y -= 6
let l7 = sprites.create(assets.image`L7`, obj)
l7.y -= 7
let l8 = sprites.create(assets.image`L8`, obj)
l8.y -= 8
game.onUpdate(function rotate() {
    for (let splorb of sprites.allOfKind(obj)) {
        transformSprites.changeRotation(splorb, 1)
    }
})
