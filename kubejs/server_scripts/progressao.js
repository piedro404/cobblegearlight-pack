// Cobble Gearlight — progressão / nivelamento
// 1) Master Ball só no fim de jogo: exige Netherita + Nether Star.

ServerEvents.recipes(event => {
  const existe = id => !Item.of(id).isEmpty()

  // ---- Pokébolas: como no All the Mons, só pelo Create (Create Cobblemon Balls Overhaul) ----
  event.remove({ type: 'minecraft:crafting_shaped', output: '#cobblemon:poke_balls' })
  event.remove({ id: 'createmonballsoverhaul:sequenced_assembly/balls/master_ball' })

  // ---- Master Ball ----
  if (existe('cobblemon:master_ball') && existe('minecraft:netherite_ingot')) {
    event.remove({ output: 'cobblemon:master_ball' })
    event.shaped('cobblemon:master_ball', [
      ' U ',
      'UBU',
      ' S '
    ], {
      U: 'minecraft:netherite_ingot',
      B: 'cobblemon:ultra_ball',
      S: 'minecraft:nether_star'
    }).id('gearlight:master_ball')
  }
})

