// Cobble Gearlight - itens e bloco do craft final
// Nomes e textos: kubejs/assets/kubejs/lang/pt_br.json e en_us.json
StartupEvents.registry('item', event => {
  event.create('engrenagem_do_horizonte')
    .rarity('epic')
    .glow(true)
    .maxStackSize(16)
    .tooltip(Text.translatable('gearlight.tooltip.engrenagem'))

  // item de transição da linha de montagem do Create
  event.create('engrenagem_incompleta', 'create:sequenced_assembly')
})

StartupEvents.registry('block', event => {
  event.create('nucleo_gearlight')
    .soundType('metal')
    .hardness(8)
    .resistance(1200)
    .lightLevel(1.0)
    .notSolid()
    .renderType('cutout')
    .requiresTool(false)
    .item(item => item.rarity('epic').glow(true).maxStackSize(1)
      .tooltip(Text.translatable('gearlight.tooltip.nucleo1'))
      .tooltip(Text.translatable('gearlight.tooltip.nucleo2')))
})
