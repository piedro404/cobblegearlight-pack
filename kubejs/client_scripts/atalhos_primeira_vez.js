// Cobble Gearlight — aplica os atalhos do pack UMA vez, no primeiro login.
// Motivo: o Modrinth App pode sincronizar o options.txt entre instâncias; aí o Default Options
// encontra o arquivo pronto e não aplica nada (o M abria o mapa em vez do inicial, o L não abria as quests...).
// Só mexe em atalhos de mods (nunca em movimento/câmera), e grava um marcador para não repetir.

const MARCA_GEARLIGHT = 'kubejs/config/gearlight_teclas_v6.json'

const TECLAS_GEARLIGHT = {
  "key.emotecraft.fastchoose": "key.keyboard.u",
  "key.buildinggadgets2.settings_menu": "key.keyboard.g:CONTROL",
  "key.buildinggadgets2.undo": "key.keyboard.u:CONTROL",
  "key.buildinggadgets2.anchor": "key.keyboard.h:CONTROL",
  "key.buildinggadgets2.range": "key.keyboard.r:CONTROL",
  "iris.keybind.shaderPackSelection": "key.keyboard.unknown",
  "iris.keybind.reload": "key.keyboard.unknown",
  "key.ftbquests.quests": "key.keyboard.l",
  "ftbultimine.change_shape.next": "key.keyboard.right",
  "ftbultimine.change_shape.prev": "key.keyboard.left",
  "key.ftbchunks.map": "key.keyboard.unknown",
  "key.ftbchunks.claim_manager": "key.keyboard.j:SHIFT",
  "key.diorama.open_map": "key.keyboard.j",
  "key.pokebike.headlight": "key.keyboard.o:ALT",
  "key.toms_storage.open_terminal": "key.keyboard.unknown",
  "crafting_on_a_stick.key.open_curios": "key.keyboard.x",
  "iris.keybind.toggleShaders": "key.keyboard.f6",
  "key.diorama.new_waypoint": "key.keyboard.b:ALT",
  "key.diorama.waypoints": "key.keyboard.unknown",
  "key.ftbchunks.minimap.zoomIn": "key.keyboard.unknown",
  "key.ftbchunks.minimap.zoomOut": "key.keyboard.unknown",
  "key.sophisticatedbackpacks.inventory_interaction": "key.keyboard.unknown",
  "key.mekanism.head_mode": "key.keyboard.unknown",
  "key.mekanism.chest_mode": "key.keyboard.unknown",
  "key.mekanism.legs_mode": "key.keyboard.unknown",
  "key.mekanism.feet_mode": "key.keyboard.unknown",
  "key.mekanism.key_hud": "key.keyboard.unknown",
  "key.easy_villagers.pick_up": "key.keyboard.unknown",
  "accessories.key.open_accessories_screen": "key.keyboard.h",
  "key.kubejs.kubedex": "key.keyboard.unknown",
  "key.effortlessbuilding.undo.desc": "key.keyboard.z:CONTROL",
  "key.effortlessbuilding.redo.desc": "key.keyboard.y:CONTROL",
  "key.cobblemon-battle-extras.battle_logs": "key.keyboard.unknown",
  "key.cobblemon_smartphone.scanner": "key.keyboard.v",
  "key.ae2.wireless_terminal": "key.keyboard.z",
  "key.ae2.wireless_pattern_encoding_terminal": "key.keyboard.z:ALT"
}

const $GL_Input = Java.loadClass('com.mojang.blaze3d.platform.InputConstants')
const $GL_Mod = Java.loadClass('net.neoforged.neoforge.client.settings.KeyModifier')
const $GL_KeyMapping = Java.loadClass('net.minecraft.client.KeyMapping')

// v7 (1.0.3): so as correcoes novas, para quem ja passou pelo v6 nao perder as proprias teclas
const MARCA_GEARLIGHT_V7 = 'kubejs/config/gearlight_teclas_v7.json'
const TECLAS_GEARLIGHT_V7 = {
  "accessories.key.open_accessories_screen": "key.keyboard.h",   // tela de acessorios: mochila nas costas
  "key.cobblemon_smartphone.scanner": "key.keyboard.v",           // C conflitava com o Modular Routers
  "crafting_on_a_stick.key.open_curios": "key.keyboard.x",        // bancada de bolso (no slot de acessorio)
  "key.ae2.wireless_terminal": "key.keyboard.z",                  // terminal sem fio do AE2
  "key.ae2.wireless_pattern_encoding_terminal": "key.keyboard.z:ALT"
}

function gearlightAplicar(tabela, marca) {
  if (JsonIO.read(marca)) return
  try {
    let mapeamentos = Client.options.keyMappings
    let aplicados = 0
    for (let i = 0; i < mapeamentos.length; i++) {
      let km = mapeamentos[i]
      let alvo = tabela[String(km.getName())]
      if (!alvo) continue
      let partes = alvo.split(':')
      let mod = partes.length > 1 ? $GL_Mod.valueFromString(partes[1]) : $GL_Mod.NONE
      km.setKeyModifierAndCode(mod, $GL_Input.getKey(partes[0]))
      aplicados++
    }
    $GL_KeyMapping.resetMapping()
    Client.options.save()
    JsonIO.write(marca, { aplicados: aplicados })
    console.info('Gearlight: ' + aplicados + ' atalhos aplicados (' + marca + ')')
  } catch (e) {
    console.error('Gearlight: falha ao aplicar atalhos: ' + e)
  }
}

ClientEvents.loggedIn(event => {
  gearlightAplicar(TECLAS_GEARLIGHT_V7, MARCA_GEARLIGHT_V7)
})

ClientEvents.loggedIn(event => {
  if (JsonIO.read(MARCA_GEARLIGHT)) return
  try {
    let mapeamentos = Client.options.keyMappings
    let aplicados = 0
    for (let i = 0; i < mapeamentos.length; i++) {
      let km = mapeamentos[i]
      let alvo = TECLAS_GEARLIGHT[String(km.getName())]
      if (!alvo) continue
      let partes = alvo.split(':')
      let mod = partes.length > 1 ? $GL_Mod.valueFromString(partes[1]) : $GL_Mod.NONE
      km.setKeyModifierAndCode(mod, $GL_Input.getKey(partes[0]))
      aplicados++
    }
    $GL_KeyMapping.resetMapping()
    Client.options.save()
    JsonIO.write(MARCA_GEARLIGHT, { aplicados: aplicados })
    console.info('Gearlight: ' + aplicados + ' atalhos aplicados')
  } catch (e) {
    console.error('Gearlight: falha ao aplicar atalhos: ' + e)
  }
})
