// Cobble Gearlight - kit inicial, livro do treinador e boas-vindas
// Roda no servidor. Kit + livro são entregues UMA vez por jogador (marcado no persistentData).
// No chat: só 4 dicas essenciais na primeira entrada. Lista completa: /keys. Livro de novo: /book.

const KIT_FLAG = 'cth_kit_inicial_v1'

const KIT = [
  ['cobblemon:poke_ball', 16],
  ['minecraft:cooked_beef', 64],
  ['cobblemon:potion', 5],
  ['minecraft:torch', 32],
  ['ftbquests:book', 1]
]

const $GL_Accessories = Java.loadClass('io.wispforest.accessories.api.AccessoriesCapability')

// Mochila já vestida no slot de costas (Accessories). Se falhar, cai no inventário.
function darMochila(player) {
  let mochila = Item.of('sophisticatedbackpacks:iron_backpack')
  let vestiu = false
  try {
    let cap = $GL_Accessories.get(player)
    if (cap != null && cap.attemptToEquipAccessory(mochila) != null) vestiu = true
  } catch (e) {
    console.warn('Gearlight: não deu para vestir a mochila: ' + e)
  }
  if (!vestiu) player.give(mochila)
}

// ---------- Livro do Treinador ----------
// O texto fica em kubejs/assets/kubejs/lang/pt_br.json e en_us.json:
// cada jogador lê no idioma do próprio jogo.
const N_PAGINAS = 15

function darLivro(player) {
  const pages = []
  for (let i = 1; i <= N_PAGINAS; i++) pages.push("'" + JSON.stringify({ translate: 'gearlight.book.' + i }) + "'")
  const nome = "'" + JSON.stringify({ translate: 'gearlight.book.title', italic: false, color: 'gold' }) + "'"
  const comp = `minecraft:written_book[minecraft:written_book_content={title:"Gearlight",author:"Piedro404",pages:[${pages.join(',')}]},minecraft:item_name=${nome}]`
  player.server.runCommandSilent(`give ${player.username} ${comp} 1`)
}

// ---------- Chat ----------
const tr = key => Text.translatable(key)

function dicasEssenciais(player) {
  ;['welcome', 'starter', 'quests', 'ultimine', 'book'].forEach(k => player.tell(tr('gearlight.chat.' + k)))
}

function todasTeclas(player) {
  ;['title', 'm', 'r', 'arrows', 'l', 'b', 'h', 'x', 'z', 'v', 'gadgets', 'j', 'ultimine', 'y', 'k', 'ftb'].forEach(k => player.tell(tr('gearlight.keys.' + k)))
}

PlayerEvents.loggedIn(event => {
  const player = event.player
  const data = player.persistentData
  if (!data.getBoolean(KIT_FLAG)) {
    data.putBoolean(KIT_FLAG, true)
    darMochila(player)
    KIT.forEach(([id, n]) => player.give(Item.of(id, n)))
    darLivro(player)
    dicasEssenciais(player)
    // abertura: título na tela + som de conquista
    let n = player.username
    player.server.runCommandSilent(`title ${n} times 20 70 30`)
    player.server.runCommandSilent(`title ${n} subtitle {"translate":"gearlight.title.sub","color":"light_purple"}`)
    player.server.runCommandSilent(`title ${n} title [{"text":"Cobble ","color":"aqua","bold":true},{"text":"Gearlight","color":"gold","bold":true}]`)
    player.server.runCommandSilent(`playsound minecraft:ui.toast.challenge_complete master ${n}`)
  }
})

ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event
  event.register(Commands.literal('keys').executes(ctx => { todasTeclas(ctx.source.player); return 1 }))
  event.register(Commands.literal('book').executes(ctx => { darLivro(ctx.source.player); return 1 }))
})

