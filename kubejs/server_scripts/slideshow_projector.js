// Slideshow Pro ships without any crafting recipe; this makes the projector craftable in survival.
// Lens (glass) + light (redstone lamp) + redstone, in an iron casing.
ServerEvents.recipes(event => {
  event.shaped('slide_show:projector', [
    'IGI',
    'RLR',
    'III'
  ], {
    I: 'minecraft:iron_ingot',
    G: 'minecraft:glass',
    R: 'minecraft:redstone',
    L: 'minecraft:redstone_lamp'
  }).id('kubejs:slideshow_projector')
})
