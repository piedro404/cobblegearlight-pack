// Cobble Gearlight - receitas do craft final + anúncio para o servidor
// Ajuste fácil: troque itens e quantidades aqui em cima. Se algum item não existir,
// a receita NÃO é registrada e o motivo aparece no log (logs/kubejs/server.log).

// Insígnias de ginásio (PKGBadges), uma em cada dente.
// Os 8 líderes do Radical Gyms entregam a insígnia ao serem derrotados
// (tabelas de drop em kubejs/data/rctmod/loot_table/trainers/single/).
const INSIGNIAS = [
  'pkgbadges:the_boulder_badge',   // Brock   - Pewter
  'pkgbadges:the_cascade_badge',   // Misty   - Cerulean
  'pkgbadges:the_thunder_badge',   // Lt. Surge - Vermilion
  'pkgbadges:the_rainbow_badge',   // Erika   - Celadon
  'pkgbadges:the_soul_badge',      // Koga    - Fuchsia
  'pkgbadges:the_marsh_badge',     // Sabrina - Saffron
  'pkgbadges:the_volcano_badge',   // Blaine  - Cinnabar
  'pkgbadges:the_rising_badge'     // Clair   - Blackthorn
]

const PECAS = {
  A: 'minecraft:netherite_ingot',                    // aro (12)
  Q: 'ae2:singularity',                             // anel interno (2)
  W: 'mekanism:pellet_antimatter',                  // anel interno (2)
  D: 'mekanism:ultimate_energy_cube',               // anel interno (2)
  U: 'minecraft:beacon',                            // anel interno (2)
  P: 'cobblemon:ability_patch',                     // peças Pokémon (4)
  C: 'cobblemon:rare_candy',                        // peças Pokémon (4)
  M: 'cobblemon:master_ball',                       // Master Balls (4) — cada uma custa Netherita
  N: 'powah:crystal_nitro',                         // cristais (2)
  H: 'mysticalagriculture:supremium_block',         // blocos de Supremium (2)
  E: 'kubejs:engrenagem_do_horizonte'               // centro
}

// 9x9 em formato de engrenagem. Dígitos 1-8 = insígnias (dentes).
const PADRAO = [
  '    1    ',
  '  8AMA2  ',
  '  APNPA  ',
  ' ACQDWCA ',
  '7MHUEUHM3',
  ' ACWDQCA ',
  '  APNPA  ',
  '  6AMA4  ',
  '    5    '
]

function existe(id) {
  const base = id.split('[')[0]
  try { return !Item.of(base).isEmpty() } catch (e) { return false }
}

ServerEvents.recipes(event => {
  const { create } = event.recipes

  // ---- Engrenagem do Horizonte: linha de montagem do Create ----
  const T = 'kubejs:engrenagem_incompleta'
  const passos = [
    'create:precision_mechanism',
    'mekanism:alloy_atomic',
    'mekanism:ultimate_control_circuit',
    'cobblemon:moon_stone',
    'powah:crystal_spirited'
  ]
  const faltando1 = passos.concat(['create:large_cogwheel']).filter(i => !existe(i))
  if (faltando1.length) {
    console.warn('[Gearlight] Engrenagem do Horizonte sem receita; faltam: ' + faltando1.join(', '))
  } else {
    create.sequenced_assembly(['kubejs:engrenagem_do_horizonte'], 'create:large_cogwheel',
      passos.map(i => create.deploying(T, [T, i])).concat([create.pressing(T, T)])
    ).transitionalItem(T).loops(2).id('gearlight:engrenagem_do_horizonte')
  }

  // ---- Núcleo Gearlight: Crafter Mecânico 9x9 ----
  const chaves = Object.assign({}, PECAS)
  INSIGNIAS.forEach((id, i) => { chaves[String(i + 1)] = id })
  const faltando2 = []
  if (INSIGNIAS.length !== 8) faltando2.push('8 IDs de insígnias (lista INSIGNIAS vazia)')
  Object.keys(chaves).forEach(k => { if (!existe(chaves[k])) faltando2.push(chaves[k]) })
  if (faltando2.length) {
    console.warn('[Gearlight] Núcleo Gearlight sem receita; faltam: ' + faltando2.join(', '))
  } else {
    create.mechanical_crafting('kubejs:nucleo_gearlight', PADRAO, chaves).id('gearlight:nucleo_gearlight')
  }
})

// ---- "Cutscene" quando alguém pega o Núcleo pela primeira vez ----
// Sem mod de câmera: é uma sequência de ~8 s com título, sons, levitação, partículas e fogos em volta do jogador.
const GL_FOGO = '{LifeTime:30,FireworksItem:{id:"minecraft:firework_rocket",count:1,components:{"minecraft:fireworks":{flight_duration:1,explosions:[{shape:"star",colors:[I;16766536,10040319],fade_colors:[I;16777215],has_trail:true,has_twinkle:true}]}}}}'

function glCutsceneNucleo(server, player) {
  let n = player.username
  let cmd = c => server.runCommandSilent(c)
  let em = c => server.runCommandSilent(`execute as ${n} at @s run ${c}`)
  cmd(`effect give ${n} minecraft:levitation 3 0 true`)
  cmd(`effect give ${n} minecraft:slow_falling 10 0 true`)
  cmd(`effect give ${n} minecraft:glowing 10 0 true`)
  em('playsound minecraft:block.beacon.activate master @a ~ ~ ~ 2 0.8')
  cmd(`title ${n} times 10 80 30`)
  cmd(`title ${n} subtitle {"translate":"gearlight.nucleo.sub","color":"light_purple"}`)
  cmd(`title ${n} title [{"text":"⚙ ","color":"gold"},{"text":"GEARLIGHT","color":"gold","bold":true},{"text":" ⚙","color":"gold"}]`)
  for (let i = 0; i < 8; i++) {
    let k = i
    server.scheduleInTicks(10 + k * 10, () => {
      let ang = k * Math.PI / 4
      let x = (Math.cos(ang) * 3).toFixed(2), z = (Math.sin(ang) * 3).toFixed(2)
      em(`particle minecraft:end_rod ~ ~1 ~ 1.5 1.5 1.5 0.05 60 force`)
      em(`summon minecraft:firework_rocket ~${x} ~ ~${z} ${GL_FOGO}`)
      em(`playsound minecraft:block.amethyst_block.chime master @a ~ ~ ~ 1.5 ${(0.6 + k * 0.1).toFixed(2)}`)
    })
  }
  server.scheduleInTicks(100, () => {
    em('particle minecraft:totem_of_undying ~ ~1 ~ 0.6 1 0.6 0.4 200 force')
    em('playsound minecraft:ui.toast.challenge_complete master @a ~ ~ ~ 2 1')
    em('playsound minecraft:entity.player.levelup master @a ~ ~ ~ 2 0.7')
    server.tell(Text.translatable('gearlight.nucleo.announce', n))
  })
}

PlayerEvents.inventoryChanged('kubejs:nucleo_gearlight', event => {
  let player = event.player
  let data = player.persistentData
  if (data.getBoolean('gearlight_nucleo')) return
  data.putBoolean('gearlight_nucleo', true)
  glCutsceneNucleo(event.server, player)
})

// ---- Sono: basta 1 jogador dormir para passar a noite (phantoms continuam ativos) ----
ServerEvents.loaded(event => {
  event.server.runCommandSilent('gamerule doInsomnia true')
  event.server.runCommandSilent('gamerule playersSleepingPercentage 0')
})

// Teste da cena (só OP): /gearlightcore
ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event
  event.register(Commands.literal('gearlightcore').requires(s => s.hasPermission(2))
    .executes(ctx => { glCutsceneNucleo(ctx.source.server, ctx.source.player); return 1 }))
})
