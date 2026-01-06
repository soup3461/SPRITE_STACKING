obj = SpriteKind.create()
l9 = sprites.create(assets.image("floor"), obj)
l9.y += 1
l10 = sprites.create(assets.image("L1"), obj)
l10.y += 2
l11 = sprites.create(assets.image("L2"), obj)
l11.y += 3
l12 = sprites.create(assets.image("L2"), obj)
l12.y += 4
l0 = sprites.create(assets.image("floor"), obj)
l1 = sprites.create(assets.image("L1"), obj)
l1.y -= 1
l2 = sprites.create(assets.image("L2"), obj)
l2.y -= 2
l3 = sprites.create(assets.image("L3"), obj)
l3.y -= 3
l4 = sprites.create(assets.image("L4"), obj)
l4.y -=4
l5 = sprites.create(assets.image("L5"), obj)
l5.y -= 5
l6 = sprites.create(assets.image("L6"), obj)
l6.y -= 6
l7 = sprites.create(assets.image("L7"), obj)
l7.y -= 7
l8 = sprites.create(assets.image("L8"), obj)
l8.y -= 8

def rotate():
    for splorb in sprites.all_of_kind(obj):
        transformSprites.change_rotation(splorb, 1)
game.on_update(rotate)