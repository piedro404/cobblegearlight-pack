// Recipe conflicts that the crafting table can solve with Polymorph, but AE2 autocrafting cannot.
// Handcrafted cupboards used the exact recipe of the Functional Storage 1x1 drawer
// (8 planks around a chest), so AE2 patterns could craft a cupboard instead of a drawer.
// The cupboard now needs a stick in the bottom middle; the drawer recipe is unchanged.
const CUPBOARD_WOODS = ['oak','spruce','birch','jungle','acacia','dark_oak','mangrove','cherry','bamboo','crimson','warped']

ServerEvents.recipes(event => {
  CUPBOARD_WOODS.forEach(w => {
    event.remove({ id: `handcrafted:${w}_cupboard` })
    event.shaped(`handcrafted:${w}_cupboard`, ['PPP', 'PCP', 'PSP'], {
      P: `minecraft:${w}_planks`,
      C: '#handcrafted:chests',
      S: 'minecraft:stick'
    }).id(`kubejs:handcrafted/${w}_cupboard`)
  })
})
