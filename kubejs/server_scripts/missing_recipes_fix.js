// Fixes for items that ship without a working recipe (found by auditing every mod's recipe files).

const COLORS = ['white','orange','magenta','light_blue','yellow','lime','pink','gray','light_gray','cyan','purple','blue','brown','green','red','black']

ServerEvents.recipes(event => {
  // CobbleFurnies: every "dark" chair/stool recipe outputs the normal chair/stool (mod bug),
  // so the dark versions were impossible to get. Dark versions use dark oak planks instead of sticks.
  COLORS.forEach(c => {
    event.custom({
      type: 'cobblefurnies:furni_crafting',
      materials: [{ count: 1, item: `minecraft:${c}_wool` }, { count: 1, item: 'minecraft:dark_oak_planks' }],
      result: { id: `cobblefurnies:${c}_dark_chair`, count: 1 }
    }).id(`kubejs:cobblefurnies/${c}_dark_chair`)
    event.custom({
      type: 'cobblefurnies:furni_crafting',
      materials: [{ count: 1, item: `minecraft:${c}_wool` }, { count: 1, item: 'minecraft:dark_oak_slab' }],
      result: { id: `cobblefurnies:${c}_dark_stool`, count: 2 }
    }).id(`kubejs:cobblefurnies/${c}_dark_stool`)
  })

  // Macaw's Windows: crimson and warped windows have no recipe (same pattern as the other woods).
  ;['crimson', 'warped'].forEach(w => {
    const mats = { '': `minecraft:${w}_stem`, '_plank': `minecraft:${w}_planks` }
    const stripped = `minecraft:stripped_${w}_stem`
    const add = (id, base, count, frame, pattern) => event.shaped(Item.of(`mcwwindows:${id}`, count), pattern, { A: frame, B: base }).id(`kubejs:mcwwindows/${id}`)
    Object.entries(mats).forEach(([suf, base]) => {
      add(`${w}${suf}_window`, base, 4, 'mcwwindows:window_base', [' A ', 'ABA', ' A '])
      add(`${w}${suf}_window2`, base, 8, 'mcwwindows:window_half_bar_base', ['AAA', 'ABA', 'AAA'])
      add(`${w}${suf}_four_window`, base, 8, 'mcwwindows:window_centre_bar_base', ['AAA', 'ABA', 'AAA'])
    })
    add(`stripped_${w}_log_window`, stripped, 4, 'mcwwindows:window_base', [' A ', 'ABA', ' A '])
    add(`stripped_${w}_log_window2`, stripped, 8, 'mcwwindows:window_half_bar_base', ['AAA', 'ABA', 'AAA'])
    add(`stripped_${w}_log_four_window`, stripped, 8, 'mcwwindows:window_centre_bar_base', ['AAA', 'ABA', 'AAA'])
  })

  // Macaw's Doors: the cherry waffle door is the only waffle door without a recipe.
  event.shaped('mcwdoors:cherry_waffle_door', ['A', 'B', 'A'], { A: 'minecraft:cherry_planks', B: 'mcwdoors:print_waffle' })
    .id('kubejs:mcwdoors/cherry_waffle_door')
})
