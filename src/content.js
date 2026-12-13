export const worldRegions=[
{name:"Ashen Marches",level:[30,42],zones:["Forsaken Crossroads","Gallowswood","Dawnreach Outskirts"],worldBoss:"The Hollow Regent"},
{name:"Pale Frontier",level:[40,55],zones:["Frostvein Expanse","Glassfall Tundra","The White Maw"],worldBoss:"Skeld, the White Maw"},
{name:"Drowned Reach",level:[52,68],zones:["Sunken Aetherium","Pearlgrave Coast","Abyssal Cathedral"],worldBoss:"Nerath the Drowned"},
{name:"Ember Crown",level:[65,80],zones:["Cinderfall Caldera","Blackglass Foundry","Ash Tyrant's Throne"],worldBoss:"Varkul, Ash Tyrant"},
{name:"Eclipse Wastes",level:[80,100],zones:["Starless Basin","Shattered Observatory","The Umbral Gate"],worldBoss:"Malgreth, Eclipse Warden"}];
export const bossCatalog=[
{name:"The Hollow Regent",region:"Ashen Marches",level:42,rank:"World Boss",element:"Shadow",mechanics:["Crownfall: frontal cone strike","Gravecall: summons revenants","Oathbreaker: arena-wide shadow pulse"],loot:["Regent's Crown","Oathglass Blade","Crown Fragment"]},
{name:"Skeld, the White Maw",region:"Pale Frontier",level:55,rank:"World Boss",element:"Frost",mechanics:["Glacial charge","Whiteout visibility phase","Shatter the ice pillars"],loot:["White Maw Fang","Frostheart Core","Glacier Mantle"]},
{name:"Nerath the Drowned",region:"Drowned Reach",level:68,rank:"World Boss",element:"Arcane",mechanics:["Tidal prison","Aether surge","Break the four warding anchors"],loot:["Nerath's Tideglass","Abyssal Core","Drowned King's Seal"]},
{name:"Varkul, Ash Tyrant",region:"Ember Crown",level:80,rank:"World Boss",element:"Fire",mechanics:["Magma eruption","Molten armor","Caldera collapse"],loot:["Ash Tyrant's Brand","Cinder Crown","Emberheart"]},
{name:"Malgreth, Eclipse Warden",region:"Eclipse Wastes",level:100,rank:"Apex Arc Boss",element:"Void",mechanics:["Eclipse pulse","Twin shade echoes","Shattered crown phase","Realm-wide final judgment"],loot:["Eclipse Warden's Relic","Malgreth's Aegis","Shard of the First Night"]}
];
export const dungeonCatalog=[
{name:"Crimson Citadel",level:35,party:5,bosses:["Gatewatcher Rhel","The Crimson Matron","Bloodbound Castellan"],mode:"Dungeon"},
{name:"Vault of the First King",level:50,party:5,bosses:["Vault Sentinel","The Uncrowned","First King's Echo"],mode:"Dungeon"},
{name:"Obsidian Spire",level:65,party:5,bosses:["Obsidian Herald","The Shard Twins","Spireheart Colossus"],mode:"Dungeon"},
{name:"Shadowbane Citadel",level:80,party:10,bosses:["Eclipse Honor Guard","Malgreth's Harbinger","Apex Arc Boss Malgreth"],mode:"Mega Raid"}
];
export const professions=[
{name:"Weaponsmithing",type:"Crafting",makes:"Swords, axes, bows and staves"},{name:"Armorsmithing",type:"Crafting",makes:"Heavy, medium and light armor"},{name:"Runecraft",type:"Crafting",makes:"Runes, sigils and spell catalysts"},{name:"Jewelcraft",type:"Crafting",makes:"Rings, amulets and socket gems"},{name:"Alchemy",type:"Crafting",makes:"Potions, elixirs and combat tonics"},{name:"Enchanting",type:"Crafting",makes:"Permanent and temporary item enchantments"},{name:"Leatherworking",type:"Crafting",makes:"Leather armor, quivers and bindings"},{name:"Cooking",type:"Crafting",makes:"Food buffs and recovery meals"},{name:"Mining",type:"Gathering",makes:"Iron, silver, aether ore and rare crystals"},{name:"Herbalism",type:"Gathering",makes:"Medicinal herbs and alchemical reagents"},{name:"Skinning",type:"Gathering",makes:"Hides, scales and monster components"}];
export const itemAffixes=[
{type:"Prefix",name:"Ruinous",stat:"Critical damage",range:"+8–14%"},{type:"Prefix",name:"Aetherbound",stat:"Maximum mana",range:"+6–12%"},{type:"Prefix",name:"Graveward",stat:"Shadow resistance",range:"+10–18%"},{type:"Prefix",name:"Crownforged",stat:"Combat power",range:"+4–8%"},{type:"Suffix",name:"of the Vanguard",stat:"Maximum health",range:"+5–9%"},{type:"Suffix",name:"of Celerity",stat:"Attack speed",range:"+3–7%"},{type:"Suffix",name:"of the Deep",stat:"Elemental damage",range:"+7–12%"},{type:"Suffix",name:"of Renewal",stat:"Health regeneration",range:"+30–55"}];
export const progressionSystems=[
{name:"Tempering",summary:"Improve an item's base values with forge materials.",maxRank:12},{name:"Masterworking",summary:"Upgrade affix strength through repeated refinement.",maxRank:12},{name:"Rune Forge",summary:"Combine runes into skill modifiers and set bonuses.",maxRank:10},{name:"Wing Ascension",summary:"Advance wing tiers using boss cores and rare feathers.",maxRank:8},{name:"Relic Resonance",summary:"Activate set bonuses by equipping matching relic pieces.",maxRank:5},{name:"Awakening",summary:"Unlock class-specific passive nodes after milestone levels.",maxRank:20}];
export const pvpModes=[{name:"Duel",players:"1v1",objective:"Defeat your opponent"},{name:"Arena Skirmish",players:"3v3",objective:"Win two rounds"},{name:"Guild Conflict",players:"10v10",objective:"Capture and hold the relic"},{name:"Realm Siege",players:"Large scale",objective:"Capture gates and defend the throne"}];
