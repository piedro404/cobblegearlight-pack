// Cobble Gearlight — quests de captura sem o Cobblemon Quests (incompatível com o Cobblemon 1.8.4:
// quebrava a escolha do inicial). Escuta o evento de captura do Cobblemon e completa as quests "custom"
// do FTB Quests por comando. Os IDs (GL_QUESTS_CAPTURA) são inseridos pelo ferramentas/missoes/gen.py.

// <ids gerados>
const GL_QUESTS_CAPTURA = {
 "total": {
  "10": "786BC977BA8D7096",
  "50": "7539225189B72DA8",
  "151": "3A2309096B506FB0"
 },
 "tipos": {
  "normal": "1FF690B40C992056",
  "fire": "79DD1B25FF6FC18E",
  "water": "1C537E316DCE86FE",
  "grass": "73702CE52B6414D8",
  "electric": "3322D099D6F53104",
  "ice": "185AC83A0D4E6A5B",
  "fighting": "79BBCFB28F35BA32",
  "poison": "54CBB40418DC49A2",
  "ground": "322930C175CBBC75",
  "flying": "758039AABD4BC7E6",
  "psychic": "5CFC50811128CED8",
  "bug": "3BF0B54716786ED0",
  "rock": "5BA344138FA7D686",
  "ghost": "3EB527BBB8D7BFAA",
  "dragon": "71D8CB5FA234ED1D",
  "dark": "1C9A8D6C0EAD872F",
  "steel": "722208C638923794",
  "fairy": "1A5F46A03C616F5F"
 },
 "especies": {
  "cobblemon:articuno": "5A766138D3C07A3F",
  "cobblemon:zapdos": "7940B078336A2915",
  "cobblemon:moltres": "1C7637F807F7FBF9",
  "cobblemon:mewtwo": "7BAB52304BB54ACE",
  "cobblemon:mew": "5BD5BF45E3411F80",
  "cobblemon:raikou": "791DD93778727862",
  "cobblemon:entei": "1F07B80D71D66D0F",
  "cobblemon:suicune": "1491D4557E3AD0EF",
  "cobblemon:lugia": "32B6AFC7279AF081",
  "cobblemon:hooh": "54BB71E0CF25C222",
  "cobblemon:celebi": "57799E09CF9CA43A",
  "cobblemon:regirock": "3CAF7104EA52C834",
  "cobblemon:regice": "15D034A775150702",
  "cobblemon:registeel": "54DD1A1D03E34130",
  "cobblemon:latias": "1F2469C35112C1CC",
  "cobblemon:latios": "1692E16A2D8431BB",
  "cobblemon:kyogre": "1680559CEF61CDE8",
  "cobblemon:groudon": "5D0F63F1C78F4C07",
  "cobblemon:rayquaza": "599CE61177A72533",
  "cobblemon:jirachi": "334CFEFA9F4D12BE",
  "cobblemon:deoxys": "175451D0C23EAFBC",
  "cobblemon:uxie": "1986AED106428A1E",
  "cobblemon:mesprit": "514BE071F840A551",
  "cobblemon:azelf": "366C4590D5F7A1D4",
  "cobblemon:dialga": "73315BCD1E8B279D",
  "cobblemon:palkia": "51CFF911B7125CA6",
  "cobblemon:heatran": "758FFCE0C6ED1D75",
  "cobblemon:regigigas": "7EF1173318756E1E",
  "cobblemon:giratina": "394278DAB9AAC87D",
  "cobblemon:cresselia": "12AF6760A133E177",
  "cobblemon:phione": "70FEAFC2048ECC8B",
  "cobblemon:manaphy": "3BF449F4704D8ED5",
  "cobblemon:darkrai": "100E169AEAF437E1",
  "cobblemon:shaymin": "5A131010C395D359",
  "cobblemon:arceus": "1F1EB1FE9C5ABE1F",
  "cobblemon:victini": "1C2A661D7D1C7FD2",
  "cobblemon:cobalion": "3EC0FA40F91058FE",
  "cobblemon:terrakion": "31C2640B62961508",
  "cobblemon:virizion": "7A24C431EF24F625",
  "cobblemon:tornadus": "3F0606B57A161C33",
  "cobblemon:thundurus": "37726605A572F184",
  "cobblemon:reshiram": "7B9B8D8BCC686C82",
  "cobblemon:zekrom": "5270191C17F05FA4",
  "cobblemon:landorus": "37F72219624B9C4F",
  "cobblemon:kyurem": "38B36D0E9AD2AFDA",
  "cobblemon:keldeo": "5F6B6AA94D2C2CE3",
  "cobblemon:meloetta": "3A04A71A1B3CE649",
  "cobblemon:genesect": "308A961BB827DE7D",
  "cobblemon:xerneas": "1A97E9A8CD802F84",
  "cobblemon:yveltal": "129BE734ADA314E2",
  "cobblemon:zygarde": "136D92A75C5FDAE2",
  "cobblemon:diancie": "37CF8E6D299A6835",
  "cobblemon:hoopa": "553A5DBC5073A453",
  "cobblemon:volcanion": "52AE46DA0D687006",
  "cobblemon:typenull": "799324A33F7237FD",
  "cobblemon:silvally": "1C2CC3311A3C8CAF",
  "cobblemon:tapukoko": "1380EE15F5A60FEC",
  "cobblemon:tapulele": "1BDB2862C3DAA8B5",
  "cobblemon:tapubulu": "58E638E087A49651",
  "cobblemon:tapufini": "555F84211E552396",
  "cobblemon:cosmog": "7D426813E45F62B5",
  "cobblemon:solgaleo": "58AC67D05EAE3789",
  "cobblemon:lunala": "5619B4FBADCF68F5",
  "cobblemon:necrozma": "59D63E8617B9D9FF",
  "cobblemon:magearna": "3769AB6AA813D5F9",
  "cobblemon:marshadow": "5BBA470E1B12FBC3",
  "cobblemon:zeraora": "5D6B719A45610218",
  "cobblemon:meltan": "56D98BD593F7B707",
  "cobblemon:melmetal": "72A6E39DAAFD8B28",
  "cobblemon:zacian": "7A04187E87E3DDD7",
  "cobblemon:zamazenta": "5B90AB8AC05348C0",
  "cobblemon:eternatus": "52C9BAAA5D772357",
  "cobblemon:kubfu": "799726027D857E79",
  "cobblemon:urshifu": "3FD608A826F40BF2",
  "cobblemon:regieleki": "30DE29F018FDC354",
  "cobblemon:regidrago": "7AC278B95212AA43",
  "cobblemon:glastrier": "1C7F80802EEB7574",
  "cobblemon:spectrier": "39A7A30251C2BFFD",
  "cobblemon:calyrex": "386DD19C02B5D805",
  "cobblemon:zarude": "7FB180711D13E3CA",
  "cobblemon:enamorus": "36E11F77B8E04AFD",
  "cobblemon:tinglu": "3C575768FEB50048",
  "cobblemon:chienpao": "15549C4EF5125850",
  "cobblemon:wochien": "3F1403873029AB46",
  "cobblemon:chiyu": "31BF63A9DBB1E9F2",
  "cobblemon:koraidon": "313F45ADD581CE48",
  "cobblemon:miraidon": "332E53A30494D14F",
  "cobblemon:walkingwake": "5E158784C869E938",
  "cobblemon:ironleaves": "72EF6875AAE1C187",
  "cobblemon:okidogi": "3D24FE5AA30A71AD",
  "cobblemon:munkidori": "1AEF5649F7F4AE18",
  "cobblemon:fezandipiti": "33DA55B3372685E1",
  "cobblemon:ogerpon": "55C2C4CC17832FF0",
  "cobblemon:terapagos": "79E2988D2F878A48",
  "cobblemon:pecharunt": "744537E4DAC6227D",
  "cobblemon:gougingfire": "3230399075B517B2",
  "cobblemon:ragingbolt": "3AE154D114A9EFF1",
  "cobblemon:ironboulder": "7F074804F8851591",
  "cobblemon:ironcrown": "155A1FDBF66848EA"
 },
 "shiny": "35054137CE9FA136"
}
// </ids gerados>

const $GL_Events = Java.loadClass('com.cobblemon.mod.common.api.events.CobblemonEvents')

function glCompletar(player, questId) {
  player.server.runCommandSilent(`ftbquests change_progress ${player.getScoreboardName()} complete ${questId}`)
}

function glAoCapturar(evento) {
  let player = evento.getPlayer()
  let pokemon = evento.getPokemon()
  if (player == null || pokemon == null) return
  let ids = GL_QUESTS_CAPTURA
  let data = player.persistentData

  // total de capturas
  let total = data.getInt('gl_capturas') + 1
  data.putInt('gl_capturas', total)
  Object.keys(ids.total).forEach(n => { if (total >= Number(n)) glCompletar(player, ids.total[n]) })

  // espécie (lendários e outros alvos)
  let especie = String(pokemon.getSpecies().getResourceIdentifier())
  if (ids.especies[especie]) glCompletar(player, ids.especies[especie])

  // tipos
  let tipos = pokemon.getTypes().iterator()
  while (tipos.hasNext()) {
    let t = String(tipos.next().getName()).toLowerCase()
    if (ids.tipos[t]) glCompletar(player, ids.tipos[t])
  }

  // shiny
  if (pokemon.getShiny() && ids.shiny) glCompletar(player, ids.shiny)
}

// Startup script: roda uma vez por sessão do jogo, então o evento é inscrito uma vez só.
// subscribe(Consumer): única sobrecarga de 1 argumento (as de 2 argumentos são ambíguas para o Rhino)
$GL_Events.POKEMON_CAPTURED.subscribe(e => {
  try { glAoCapturar(e) } catch (err) { console.error('Gearlight captura: ' + err) }
})
