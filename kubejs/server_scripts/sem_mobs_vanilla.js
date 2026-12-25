// Cobble Gearlight - mundo só de Pokémon (estilo Cobbleverse)
// No Overworld, criaturas do Minecraft (hostis e pacíficas) não nascem sozinhas.
// Continuam valendo: spawners e trial spawners de masmorra, aldeões de vila,
// filhotes por cruzamento, ovos de spawn, criaturas invocadas (Wither, golem)
// e o mercador ambulante. Nether e End ficam normais (Nether Star, blaze, enderman).
// Mods (Cobblemon, treinadores, fadas da empregada...) não são afetados.

const SEM_MOBS_TIPOS = ['natural', 'chunk_generation', 'patrol', 'reinforcement']

EntityEvents.checkSpawn(event => {
  const entidade = event.entity
  if (!entidade) return
  if (String(entidade.type).split(':')[0] !== 'minecraft') return
  if (String(event.level.dimension) !== 'minecraft:overworld') return
  const tipo = String(event.type).toLowerCase()
  if (SEM_MOBS_TIPOS.indexOf(tipo) >= 0) event.cancel()
})

