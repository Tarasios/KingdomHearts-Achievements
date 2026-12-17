/* =====================================================================
   Kingdom Hearts III — tracker data for the generic engine
   (js/kh-tracker.js). Defines the global TRACKER_GAME and registers it on
   window.KH_GAMES (read by js/kh-summary.js for the landing-page totals).

   Only structure + stable English ids live here; all DISPLAY TEXT (item
   names, "where"/"how to obtain", notes, column headers) lives in
   lang/messages/<lang>/<page>.json and is matched by section id + item
   index — keep the item ORDER here in sync with the lang "items" map.

   The full data schema is documented at the top of js/kh-tracker.js.
   Terse keys to grep for: k = column/check field key, g = group header,
   c = per-character filter, th = check-header lang key; cross-section
   auto-completion = autoChecks, optional "Worlds" tab = worldSummary.
   ===================================================================== */
var TRACKER_GAME = {
  "id": "kh3",
  "storeKey": "kh3_progress_v1",
  "charKey": null,
  "chars": [],
  "trophyAuto": {
    "Hidden Kings": "lucky",
    "Know Thine Enemy": {
      "section": "adversaries",
      "itemNot": {
        "x": true
      }
    },
    "No Stone Unturned": "treasures",
    "Synthesist": "synthrecipes",
    "One for the Books": {
      "section": "records",
      "itemNot": {
        "x": true
      }
    },
    "Tall Enough to Ride": {
      "section": "records",
      "itemHas": {
        "g": "Attractions"
      },
      "need": 1
    },
    "Heartbound": {
      "section": "records",
      "itemHas": {
        "g": "Links"
      },
      "need": 1
    },
    "Flanmeister": "flan",
    "Salvager": {
      "section": "gummitreasures",
      "need": 20
    },
    "Stargazer": {
      "section": "gummimissions",
      "nameEndsWith": " Gazer"
    },
    "Thermosphere": {
      "section": "gummibattles",
      "itemHas": {
        "name": "Clash with the Schwarzgeist"
      }
    },
    "Cornucopia": "ingredients",
    "Full Course": {
      "section": "recipecol",
      "need": 1
    },
    "Master Chef": "recipecol",
    "Muscle Memory": {
      "section": "classic",
      "need": 1
    },
    "Classically Trained": "classic",
    "Blademaster": {
      "section": "keyblades",
      "check": "max",
      "need": 1
    },
    "Ultima Weapon": {
      "section": "keyblades",
      "itemHas": {
        "name": "Ultima Weapon"
      }
    },
    "All-rounder": "ezmerits",
    "Risk-taker": {
      "section": "promerits",
      "sum": "pts",
      "need": 364125
    },
    "Start Analysis": {
      "section": "databattles",
      "itemHas": {
        "g": "Limitcut Episode"
      },
      "need": 1
    },
    "Analysis Complete": {
      "section": "databattles",
      "itemHas": {
        "g": "Limitcut Episode"
      }
    },
    "Beyond the Curtain": {
      "section": "databattles",
      "itemHas": {
        "name": "Yozora"
      }
    }
  },
  "dashTrophies": true,
  "tabs": [
    {
      "id": "trophies",
      "sections": [
        {
          "id": "trophies",
          "trophies": true,
          "cols": [
            {
              "k": "rarity",
              "rarity": true
            },
            {
              "k": "name",
              "name": true
            },
            {
              "k": "desc"
            }
          ],
          "items": [
            {
              "name": "A New Journey"
            },
            {
              "name": "Clash of the Gods"
            },
            {
              "name": "A Wish at Twilight"
            },
            {
              "name": "Inseparable Friends"
            },
            {
              "name": "Happily Ever After"
            },
            {
              "name": "The Power of Laughter"
            },
            {
              "name": "An Act of True Love"
            },
            {
              "name": "Way of the Pirate"
            },
            {
              "name": "Making a Difference"
            },
            {
              "name": "Home Again"
            },
            {
              "name": "The Hearts Joined to His"
            },
            {
              "name": "No Matter What"
            },
            {
              "name": "The Battle to End All"
            },
            {
              "name": "Another Chapter Closed"
            },
            {
              "name": "Hidden Kings"
            },
            {
              "name": "Know Thine Enemy"
            },
            {
              "name": "No Stone Unturned"
            },
            {
              "name": "Synthesist"
            },
            {
              "name": "One for the Books"
            },
            {
              "name": "Tall Enough to Ride"
            },
            {
              "name": "Heartbound"
            },
            {
              "name": "Grand Mage"
            },
            {
              "name": "Knight"
            },
            {
              "name": "Bishop"
            },
            {
              "name": "Rook"
            },
            {
              "name": "Flanmeister"
            },
            {
              "name": "Salvager"
            },
            {
              "name": "Stargazer"
            },
            {
              "name": "Thermosphere"
            },
            {
              "name": "Centurion"
            },
            {
              "name": "Festive Dancer"
            },
            {
              "name": "Shield Shredder"
            },
            {
              "name": "Datascraper"
            },
            {
              "name": "Dreadnought"
            },
            {
              "name": "True Captain"
            },
            {
              "name": "Say Cheese!"
            },
            {
              "name": "Lasting Memories"
            },
            {
              "name": "Cornucopia"
            },
            {
              "name": "Full Course"
            },
            {
              "name": "Master Chef"
            },
            {
              "name": "Muscle Memory"
            },
            {
              "name": "Classically Trained"
            },
            {
              "name": "Blademaster"
            },
            {
              "name": "Ultima Weapon"
            },
            {
              "name": "Leveled Out"
            },
            {
              "name": "All-rounder",
              "g": "Re Mind DLC"
            },
            {
              "name": "Risk-taker",
              "g": "Re Mind DLC"
            },
            {
              "name": "Behind the Curtain",
              "g": "Re Mind DLC"
            },
            {
              "name": "Start Analysis",
              "g": "Re Mind DLC"
            },
            {
              "name": "Analysis Complete",
              "g": "Re Mind DLC"
            },
            {
              "name": "Beyond the Curtain",
              "g": "Re Mind DLC"
            }
          ]
        }
      ]
    },
    {
      "id": "lucky",
      "sections": [
        {
          "id": "lucky",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "area"
            },
            {
              "k": "where"
            }
          ],
          "items": [
            {
              "name": "1",
              "g": "Olympus"
            },
            {
              "name": "2",
              "g": "Olympus"
            },
            {
              "name": "3",
              "g": "Olympus"
            },
            {
              "name": "4",
              "g": "Olympus"
            },
            {
              "name": "5",
              "g": "Olympus"
            },
            {
              "name": "6",
              "g": "Olympus"
            },
            {
              "name": "7",
              "g": "Olympus"
            },
            {
              "name": "8",
              "g": "Olympus"
            },
            {
              "name": "9",
              "g": "Olympus"
            },
            {
              "name": "10",
              "g": "Olympus"
            },
            {
              "name": "11",
              "g": "Olympus"
            },
            {
              "name": "12",
              "g": "Olympus"
            },
            {
              "name": "1",
              "g": "Twilight Town"
            },
            {
              "name": "2",
              "g": "Twilight Town"
            },
            {
              "name": "3",
              "g": "Twilight Town"
            },
            {
              "name": "4",
              "g": "Twilight Town"
            },
            {
              "name": "5",
              "g": "Twilight Town"
            },
            {
              "name": "6",
              "g": "Twilight Town"
            },
            {
              "name": "7",
              "g": "Twilight Town"
            },
            {
              "name": "8",
              "g": "Twilight Town"
            },
            {
              "name": "9",
              "g": "Twilight Town"
            },
            {
              "name": "1",
              "g": "Toy Box"
            },
            {
              "name": "2",
              "g": "Toy Box"
            },
            {
              "name": "3",
              "g": "Toy Box"
            },
            {
              "name": "4",
              "g": "Toy Box"
            },
            {
              "name": "5",
              "g": "Toy Box"
            },
            {
              "name": "6",
              "g": "Toy Box"
            },
            {
              "name": "7",
              "g": "Toy Box"
            },
            {
              "name": "8",
              "g": "Toy Box"
            },
            {
              "name": "9",
              "g": "Toy Box"
            },
            {
              "name": "10",
              "g": "Toy Box"
            },
            {
              "name": "11",
              "g": "Toy Box"
            },
            {
              "name": "1",
              "g": "Kingdom of Corona"
            },
            {
              "name": "2",
              "g": "Kingdom of Corona"
            },
            {
              "name": "3",
              "g": "Kingdom of Corona"
            },
            {
              "name": "4",
              "g": "Kingdom of Corona"
            },
            {
              "name": "5",
              "g": "Kingdom of Corona"
            },
            {
              "name": "6",
              "g": "Kingdom of Corona"
            },
            {
              "name": "7",
              "g": "Kingdom of Corona"
            },
            {
              "name": "8",
              "g": "Kingdom of Corona"
            },
            {
              "name": "9",
              "g": "Kingdom of Corona"
            },
            {
              "name": "1",
              "g": "Monstropolis"
            },
            {
              "name": "2",
              "g": "Monstropolis"
            },
            {
              "name": "3",
              "g": "Monstropolis"
            },
            {
              "name": "4",
              "g": "Monstropolis"
            },
            {
              "name": "5",
              "g": "Monstropolis"
            },
            {
              "name": "6",
              "g": "Monstropolis"
            },
            {
              "name": "7",
              "g": "Monstropolis"
            },
            {
              "name": "8",
              "g": "Monstropolis"
            },
            {
              "name": "9",
              "g": "Monstropolis"
            },
            {
              "name": "10",
              "g": "Monstropolis"
            },
            {
              "name": "11",
              "g": "Monstropolis"
            },
            {
              "name": "1",
              "g": "Arendelle"
            },
            {
              "name": "2",
              "g": "Arendelle"
            },
            {
              "name": "3",
              "g": "Arendelle"
            },
            {
              "name": "4",
              "g": "Arendelle"
            },
            {
              "name": "5",
              "g": "Arendelle"
            },
            {
              "name": "6",
              "g": "Arendelle"
            },
            {
              "name": "7",
              "g": "Arendelle"
            },
            {
              "name": "8",
              "g": "Arendelle"
            },
            {
              "name": "9",
              "g": "Arendelle"
            },
            {
              "name": "10",
              "g": "Arendelle"
            },
            {
              "name": "11",
              "g": "Arendelle"
            },
            {
              "name": "1",
              "g": "The Hundred Acre Wood"
            },
            {
              "name": "2",
              "g": "The Hundred Acre Wood"
            },
            {
              "name": "3",
              "g": "The Hundred Acre Wood"
            },
            {
              "name": "1",
              "g": "San Fransokyo"
            },
            {
              "name": "2",
              "g": "San Fransokyo"
            },
            {
              "name": "3",
              "g": "San Fransokyo"
            },
            {
              "name": "4",
              "g": "San Fransokyo"
            },
            {
              "name": "5",
              "g": "San Fransokyo"
            },
            {
              "name": "6",
              "g": "San Fransokyo"
            },
            {
              "name": "7",
              "g": "San Fransokyo"
            },
            {
              "name": "8",
              "g": "San Fransokyo"
            },
            {
              "name": "9",
              "g": "San Fransokyo"
            },
            {
              "name": "10",
              "g": "San Fransokyo"
            },
            {
              "name": "11",
              "g": "San Fransokyo"
            },
            {
              "name": "1",
              "g": "The Caribbean"
            },
            {
              "name": "2",
              "g": "The Caribbean"
            },
            {
              "name": "3",
              "g": "The Caribbean"
            },
            {
              "name": "4",
              "g": "The Caribbean"
            },
            {
              "name": "5",
              "g": "The Caribbean"
            },
            {
              "name": "6",
              "g": "The Caribbean"
            },
            {
              "name": "7",
              "g": "The Caribbean"
            },
            {
              "name": "8",
              "g": "The Caribbean"
            },
            {
              "name": "9",
              "g": "The Caribbean"
            },
            {
              "name": "10",
              "g": "The Caribbean"
            },
            {
              "name": "11",
              "g": "The Caribbean"
            },
            {
              "name": "12",
              "g": "The Caribbean"
            },
            {
              "name": "13",
              "g": "The Caribbean"
            }
          ],
          "groupsClosed": true
        }
      ]
    },
    {
      "id": "treasures",
      "sections": [
        {
          "id": "treasures",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "area"
            },
            {
              "k": "where"
            }
          ],
          "items": [
            {
              "name": "Power Ring",
              "g": "Olympus"
            },
            {
              "name": "Water Cufflink",
              "g": "Olympus"
            },
            {
              "name": "Potion",
              "g": "Olympus"
            },
            {
              "name": "Panacea",
              "g": "Olympus"
            },
            {
              "name": "Ability Ring",
              "g": "Olympus"
            },
            {
              "name": "Bronze Necklace",
              "g": "Olympus"
            },
            {
              "name": "Potion",
              "g": "Olympus"
            },
            {
              "name": "AP Boost",
              "g": "Olympus"
            },
            {
              "name": "Map: Mount Olympus",
              "g": "Olympus"
            },
            {
              "name": "AP Boost",
              "g": "Olympus"
            },
            {
              "name": "Fluorite",
              "g": "Olympus"
            },
            {
              "name": "Hi-Ether",
              "g": "Olympus"
            },
            {
              "name": "AP Boost",
              "g": "Olympus"
            },
            {
              "name": "Potion",
              "g": "Olympus"
            },
            {
              "name": "Fluorite",
              "g": "Olympus"
            },
            {
              "name": "Ether",
              "g": "Olympus"
            },
            {
              "name": "Mega-Potion",
              "g": "Olympus"
            },
            {
              "name": "Magic Ring",
              "g": "Olympus"
            },
            {
              "name": "Ether",
              "g": "Olympus"
            },
            {
              "name": "Shield Belt",
              "g": "Olympus"
            },
            {
              "name": "Potion",
              "g": "Olympus"
            },
            {
              "name": "AP Boost",
              "g": "Olympus"
            },
            {
              "name": "Potion",
              "g": "Olympus"
            },
            {
              "name": "Map: Thebes",
              "g": "Olympus"
            },
            {
              "name": "Fluorite",
              "g": "Olympus"
            },
            {
              "name": "Refocuser",
              "g": "Olympus"
            },
            {
              "name": "Potion",
              "g": "Olympus"
            },
            {
              "name": "Mythril Shard",
              "g": "Olympus"
            },
            {
              "name": "Map: Realm of the Gods",
              "g": "Olympus"
            },
            {
              "name": "Refocuser",
              "g": "Olympus"
            },
            {
              "name": "Elixir",
              "g": "Olympus"
            },
            {
              "name": "Potion",
              "g": "Olympus"
            },
            {
              "name": "Map: The Neighborhood",
              "g": "Twilight Town"
            },
            {
              "name": "Mythril Shard",
              "g": "Twilight Town"
            },
            {
              "name": "Fluorite",
              "g": "Twilight Town"
            },
            {
              "name": "Fluorite",
              "g": "Twilight Town"
            },
            {
              "name": "Hi-Potion",
              "g": "Twilight Town"
            },
            {
              "name": "Refocuser",
              "g": "Twilight Town"
            },
            {
              "name": "AP Boost",
              "g": "Twilight Town"
            },
            {
              "name": "Ether",
              "g": "Twilight Town"
            },
            {
              "name": "Fluorite",
              "g": "Twilight Town"
            },
            {
              "name": "Defense Boost",
              "g": "Twilight Town"
            },
            {
              "name": "Map: Andy's House",
              "g": "Toy Box"
            },
            {
              "name": "Elixir",
              "g": "Toy Box"
            },
            {
              "name": "Mythril Gem",
              "g": "Toy Box"
            },
            {
              "name": "Fluorite",
              "g": "Toy Box"
            },
            {
              "name": "Map: Galaxy Toys",
              "g": "Toy Box"
            },
            {
              "name": "Petite Ribbon",
              "g": "Toy Box"
            },
            {
              "name": "Potion",
              "g": "Toy Box"
            },
            {
              "name": "Strength Boost",
              "g": "Toy Box"
            },
            {
              "name": "Ether",
              "g": "Toy Box"
            },
            {
              "name": "Soldier's Earring",
              "g": "Toy Box"
            },
            {
              "name": "Refocuser",
              "g": "Toy Box"
            },
            {
              "name": "Ether",
              "g": "Toy Box"
            },
            {
              "name": "Taxi Troubles",
              "g": "Toy Box"
            },
            {
              "name": "Gold Amulet",
              "g": "Toy Box"
            },
            {
              "name": "Mage's Staff+",
              "g": "Toy Box"
            },
            {
              "name": "Fluorite",
              "g": "Toy Box"
            },
            {
              "name": "Fire Bangle",
              "g": "Toy Box"
            },
            {
              "name": "Hi-Ether",
              "g": "Toy Box"
            },
            {
              "name": "Abas Chain",
              "g": "Toy Box"
            },
            {
              "name": "Ability Ring+",
              "g": "Toy Box"
            },
            {
              "name": "Fluorite",
              "g": "Toy Box"
            },
            {
              "name": "Potion",
              "g": "Toy Box"
            },
            {
              "name": "Buster Ring",
              "g": "Toy Box"
            },
            {
              "name": "The Barnyard Battle",
              "g": "Toy Box"
            },
            {
              "name": "Thunder Trinket",
              "g": "Toy Box"
            },
            {
              "name": "Fire Cufflink",
              "g": "Toy Box"
            },
            {
              "name": "Hi-Refocuser",
              "g": "Toy Box"
            },
            {
              "name": "Mythril Stone",
              "g": "Toy Box"
            },
            {
              "name": "Mickey Cuts Up",
              "g": "Toy Box"
            },
            {
              "name": "Mask Rosette",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Elven Bandanna",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Wind Fan",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Bronze Amulet",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Panacea",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Potion",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Map: The Forest (1/2)",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Refocuser",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Camping Out",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Map: The Forest (2/2)",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Potion",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Shadow Anklet",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Mage's Earring",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Aero Cufflink",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Defense Belt",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Damascus",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Mythril Stone",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Ether",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Damascus",
              "g": "Kingdom of Corona"
            },
            {
              "name": "AP Boost",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Hi-Ether",
              "g": "Kingdom of Corona"
            },
            {
              "name": "The Wayward Canary",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Magic Boost",
              "g": "Kingdom of Corona"
            },
            {
              "name": "The Karnival Kid",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Ether",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Sea Bass en Papillote+",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Rune Ring",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Hi-Potion",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Map: Monster's, Inc.",
              "g": "Monstropolis"
            },
            {
              "name": "Hi-Potion",
              "g": "Monstropolis"
            },
            {
              "name": "Technician's Ring+",
              "g": "Monstropolis"
            },
            {
              "name": "Refocuser",
              "g": "Monstropolis"
            },
            {
              "name": "Fencer's Earring",
              "g": "Monstropolis"
            },
            {
              "name": "Star Shield+",
              "g": "Monstropolis"
            },
            {
              "name": "Hi-Potion",
              "g": "Monstropolis"
            },
            {
              "name": "Thunder Cuffling",
              "g": "Monstropolis"
            },
            {
              "name": "Map: The Factory",
              "g": "Monstropolis"
            },
            {
              "name": "How to Play Golf",
              "g": "Monstropolis"
            },
            {
              "name": "Damascus",
              "g": "Monstropolis"
            },
            {
              "name": "Umbrella Rosette",
              "g": "Monstropolis"
            },
            {
              "name": "Hi-Potion",
              "g": "Monstropolis"
            },
            {
              "name": "Valor Ring",
              "g": "Monstropolis"
            },
            {
              "name": "Firefighter Rosette",
              "g": "Monstropolis"
            },
            {
              "name": "Fira Bangle",
              "g": "Monstropolis"
            },
            {
              "name": "Damascus",
              "g": "Monstropolis"
            },
            {
              "name": "Ether",
              "g": "Monstropolis"
            },
            {
              "name": "Mickey's Circus",
              "g": "Monstropolis"
            },
            {
              "name": "Mega-Ether",
              "g": "Monstropolis"
            },
            {
              "name": "Megalixir",
              "g": "Monstropolis"
            },
            {
              "name": "Hi-Refocuser",
              "g": "Monstropolis"
            },
            {
              "name": "Map: The North Mountain",
              "g": "Arendelle"
            },
            {
              "name": "Blizzard Choker",
              "g": "Arendelle"
            },
            {
              "name": "Damascus",
              "g": "Arendelle"
            },
            {
              "name": "Elixir",
              "g": "Arendelle"
            },
            {
              "name": "Guardian's Belt",
              "g": "Arendelle"
            },
            {
              "name": "Force Ring",
              "g": "Arendelle"
            },
            {
              "name": "Mickey's Kitten Catch",
              "g": "Arendelle"
            },
            {
              "name": "The Klondike Kid",
              "g": "Arendelle"
            },
            {
              "name": "Orichalcum",
              "g": "Arendelle"
            },
            {
              "name": "Map: The Labyrinth of Ice",
              "g": "Arendelle"
            },
            {
              "name": "Dark Anklet",
              "g": "Arendelle"
            },
            {
              "name": "Snowman Rosette",
              "g": "Arendelle"
            },
            {
              "name": "Damascus",
              "g": "Arendelle"
            },
            {
              "name": "Barnyard Sports",
              "g": "Arendelle"
            },
            {
              "name": "Blizzard Cufflink",
              "g": "Arendelle"
            },
            {
              "name": "Hi-Potion",
              "g": "Arendelle"
            },
            {
              "name": "Refocuser",
              "g": "Arendelle"
            },
            {
              "name": "Hi-Ether",
              "g": "Arendelle"
            },
            {
              "name": "Blizzara Choker",
              "g": "Arendelle"
            },
            {
              "name": "AP Boost",
              "g": "Arendelle"
            },
            {
              "name": "Mega-Ether",
              "g": "Arendelle"
            },
            {
              "name": "Silver Amulet",
              "g": "Arendelle"
            },
            {
              "name": "Magician's Wand+",
              "g": "Arendelle"
            },
            {
              "name": "Slayer's Earring",
              "g": "Arendelle"
            },
            {
              "name": "Damascus",
              "g": "Arendelle"
            },
            {
              "name": "Master's Ring",
              "g": "The Caribbean"
            },
            {
              "name": "Adamantite",
              "g": "The Caribbean"
            },
            {
              "name": "Orichalcum",
              "g": "The Caribbean"
            },
            {
              "name": "Fishin' Frenzy",
              "g": "The Caribbean"
            },
            {
              "name": "Damascus",
              "g": "The Caribbean"
            },
            {
              "name": "Silver Necklace",
              "g": "The Caribbean"
            },
            {
              "name": "Cosmic Arts",
              "g": "The Caribbean"
            },
            {
              "name": "Mega-Ether",
              "g": "The Caribbean"
            },
            {
              "name": "Electrum",
              "g": "The Caribbean"
            },
            {
              "name": "Cast Out to Sea",
              "g": "The Caribbean"
            },
            {
              "name": "Electrum",
              "g": "The Caribbean"
            },
            {
              "name": "Orichalcum+",
              "g": "The Caribbean",
              "gives": [
                {
                  "sec": "oriplus",
                  "name": "Exile Island chest"
                }
              ]
            },
            {
              "name": "Beach Party",
              "g": "The Caribbean"
            },
            {
              "name": "Yin-Yang Cufflink",
              "g": "The Caribbean"
            },
            {
              "name": "Ocean Heartbinder",
              "g": "The Caribbean"
            },
            {
              "name": "Acrisius",
              "g": "The Caribbean"
            },
            {
              "name": "Map: Isla de los Mástiles",
              "g": "The Caribbean"
            },
            {
              "name": "Map: Ship's End",
              "g": "The Caribbean"
            },
            {
              "name": "Map: Sandbar Isle",
              "g": "The Caribbean"
            },
            {
              "name": "Map: Huddled Isles",
              "g": "The Caribbean"
            },
            {
              "name": "Panacea",
              "g": "The Caribbean"
            },
            {
              "name": "Mega-Potion",
              "g": "The Caribbean"
            },
            {
              "name": "Insulator Rosette",
              "g": "The Caribbean"
            },
            {
              "name": "Adamantite",
              "g": "The Caribbean"
            },
            {
              "name": "Orichalcum",
              "g": "The Caribbean"
            },
            {
              "name": "Hungry Crystal",
              "g": "The Caribbean"
            },
            {
              "name": "Adamantite",
              "g": "The Caribbean"
            },
            {
              "name": "Damascus",
              "g": "The Caribbean"
            },
            {
              "name": "Orichalcum",
              "g": "The Caribbean"
            },
            {
              "name": "Adamantite",
              "g": "The Caribbean"
            },
            {
              "name": "Electrum",
              "g": "The Caribbean"
            },
            {
              "name": "Adamantite",
              "g": "The Caribbean"
            },
            {
              "name": "Orichalcum",
              "g": "The Caribbean"
            },
            {
              "name": "Storm Anchor+",
              "g": "The Caribbean"
            },
            {
              "name": "Electrum",
              "g": "The Caribbean"
            },
            {
              "name": "Orichalcum",
              "g": "The Caribbean"
            },
            {
              "name": "Adamantite",
              "g": "The Caribbean"
            },
            {
              "name": "Electrum",
              "g": "The Caribbean"
            },
            {
              "name": "Adamantite",
              "g": "The Caribbean"
            },
            {
              "name": "Hungry Crystal",
              "g": "The Caribbean"
            },
            {
              "name": "Damascus",
              "g": "The Caribbean"
            },
            {
              "name": "Firaga Bangle",
              "g": "The Caribbean"
            },
            {
              "name": "Blizzaga Choker",
              "g": "The Caribbean"
            },
            {
              "name": "Chaos Anklet",
              "g": "The Caribbean"
            },
            {
              "name": "Celestriad",
              "g": "The Caribbean"
            },
            {
              "name": "Hi-Refocuser",
              "g": "The Caribbean"
            },
            {
              "name": "Mickey's Prison Escape",
              "g": "The Caribbean"
            },
            {
              "name": "Sorcerer's Ring",
              "g": "The Caribbean"
            },
            {
              "name": "Hi-Potion",
              "g": "The Caribbean"
            },
            {
              "name": "Mega-Ether",
              "g": "The Caribbean"
            },
            {
              "name": "Map: Port Royal Waters",
              "g": "The Caribbean"
            },
            {
              "name": "Tent",
              "g": "The Caribbean"
            },
            {
              "name": "Hi-Ether",
              "g": "The Caribbean"
            },
            {
              "name": "Elixir",
              "g": "The Caribbean"
            },
            {
              "name": "Mega-Potion",
              "g": "The Caribbean"
            },
            {
              "name": "Ether",
              "g": "The Caribbean"
            },
            {
              "name": "Aegis Chain",
              "g": "San Fransokyo"
            },
            {
              "name": "Skill Ring+",
              "g": "San Fransokyo"
            },
            {
              "name": "Map: The City",
              "g": "San Fransokyo"
            },
            {
              "name": "Hi-Refocuser",
              "g": "San Fransokyo"
            },
            {
              "name": "AP Boost",
              "g": "San Fransokyo"
            },
            {
              "name": "Electrum",
              "g": "San Fransokyo"
            },
            {
              "name": "Phantom Ring",
              "g": "San Fransokyo"
            },
            {
              "name": "AP Boost",
              "g": "San Fransokyo"
            },
            {
              "name": "Mega-Ether",
              "g": "San Fransokyo"
            },
            {
              "name": "Adamantite",
              "g": "San Fransokyo"
            },
            {
              "name": "Mega-Potion",
              "g": "San Fransokyo"
            },
            {
              "name": "Thundaga Trinket",
              "g": "San Fransokyo"
            },
            {
              "name": "Elixir",
              "g": "San Fransokyo"
            },
            {
              "name": "Storm Fan",
              "g": "San Fransokyo"
            },
            {
              "name": "AP Boost",
              "g": "San Fransokyo"
            },
            {
              "name": "Magic Boost",
              "g": "San Fransokyo"
            },
            {
              "name": "Hi-Ether",
              "g": "San Fransokyo"
            },
            {
              "name": "Mega-Ether",
              "g": "San Fransokyo"
            },
            {
              "name": "Nirvana+",
              "g": "San Fransokyo"
            },
            {
              "name": "AP Boost",
              "g": "San Fransokyo"
            },
            {
              "name": "Damascus",
              "g": "San Fransokyo"
            },
            {
              "name": "Adamantite",
              "g": "San Fransokyo"
            },
            {
              "name": "Divine Bandana",
              "g": "San Fransokyo"
            },
            {
              "name": "Hi-Refocuser",
              "g": "San Fransokyo"
            },
            {
              "name": "Star Charm",
              "g": "San Fransokyo"
            },
            {
              "name": "Electrum",
              "g": "San Fransokyo"
            },
            {
              "name": "Buster Band",
              "g": "San Fransokyo"
            },
            {
              "name": "Magic Boost",
              "g": "San Fransokyo"
            },
            {
              "name": "Strength Boost",
              "g": "San Fransokyo"
            },
            {
              "name": "Midnight Anklet",
              "g": "San Fransokyo"
            },
            {
              "name": "Mega-Potion",
              "g": "San Fransokyo"
            },
            {
              "name": "Damascus",
              "g": "San Fransokyo"
            },
            {
              "name": "AP Boost",
              "g": "San Fransokyo"
            },
            {
              "name": "Mickey's Mechanical Man",
              "g": "San Fransokyo"
            },
            {
              "name": "How to Play Baseball",
              "g": "San Fransokyo"
            },
            {
              "name": "Mickey Steps Out",
              "g": "San Fransokyo"
            },
            {
              "name": "Map: The Badlands",
              "g": "The Keyblade Graveyard"
            },
            {
              "name": "Cosmic Belt",
              "g": "The Keyblade Graveyard"
            },
            {
              "name": "Map: The Skein of Severance",
              "g": "The Keyblade Graveyard"
            },
            {
              "name": "Megalixir",
              "g": "The Keyblade Graveyard"
            },
            {
              "name": "Mega-Potion",
              "g": "The Keyblade Graveyard"
            },
            {
              "name": "Mega-Ether",
              "g": "The Keyblade Graveyard"
            },
            {
              "name": "Orichalcum+",
              "g": "The Final World",
              "gives": [
                {
                  "sec": "oriplus",
                  "name": "The Final World chest"
                }
              ]
            },
            {
              "name": "Map: The Stairway to the Sky",
              "g": "Scala ad Caelum"
            },
            {
              "name": "Map: Breezy Quarter",
              "g": "Scala ad Caelum"
            },
            {
              "name": "Megalixir",
              "g": "Scala ad Caelum"
            },
            {
              "name": "Tarte aux Fruits+",
              "g": "Scala ad Caelum"
            },
            {
              "name": "Wellspring Crystal",
              "g": "Scala ad Caelum"
            },
            {
              "name": "Wellspring Gem",
              "g": "Scala ad Caelum"
            },
            {
              "name": "Mega-Ether",
              "g": "Scala ad Caelum"
            },
            {
              "name": "Electrum",
              "g": "Scala ad Caelum"
            },
            {
              "name": "Hungry Crystal",
              "g": "Scala ad Caelum"
            }
          ],
          "groupsClosed": true,
          "journal": {
            "perRow": 8
          }
        }
      ]
    },
    {
      "id": "gummiphone",
      "sections": [
        {
          "id": "adversaries",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "where"
            }
          ],
          "items": [
            {
              "name": "Shadow",
              "g": "Heartless"
            },
            {
              "name": "Neoshadow",
              "g": "Heartless"
            },
            {
              "name": "Fluttering",
              "g": "Heartless"
            },
            {
              "name": "Flame Core",
              "g": "Heartless"
            },
            {
              "name": "Water Core",
              "g": "Heartless"
            },
            {
              "name": "Earth Core",
              "g": "Heartless"
            },
            {
              "name": "Dark Inferno",
              "g": "Heartless"
            },
            {
              "name": "Soldier",
              "g": "Heartless"
            },
            {
              "name": "High Soldier",
              "g": "Heartless"
            },
            {
              "name": "Air Soldier",
              "g": "Heartless"
            },
            {
              "name": "Large Body",
              "g": "Heartless"
            },
            {
              "name": "Helmed Body",
              "g": "Heartless"
            },
            {
              "name": "Vermilion Samba",
              "g": "Heartless"
            },
            {
              "name": "Marine Rumba",
              "g": "Heartless"
            },
            {
              "name": "Gold Beat",
              "g": "Heartless"
            },
            {
              "name": "Malachite Bolero",
              "g": "Heartless"
            },
            {
              "name": "Popcat",
              "g": "Heartless"
            },
            {
              "name": "Vitality Popcat",
              "g": "Heartless"
            },
            {
              "name": "Magic Popcat",
              "g": "Heartless"
            },
            {
              "name": "Focus Popcat",
              "g": "Heartless"
            },
            {
              "name": "Munny Popcat",
              "g": "Heartless"
            },
            {
              "name": "Bizarre Archer",
              "g": "Heartless"
            },
            {
              "name": "Rock Troll",
              "g": "Heartless"
            },
            {
              "name": "Metal Troll",
              "g": "Heartless"
            },
            {
              "name": "Satyr",
              "g": "Heartless"
            },
            {
              "name": "Mechanitaur",
              "g": "Heartless"
            },
            {
              "name": "Toy Trooper",
              "g": "Heartless"
            },
            {
              "name": "Pole Cannon",
              "g": "Heartless"
            },
            {
              "name": "Marionette",
              "g": "Heartless"
            },
            {
              "name": "Powerwild",
              "g": "Heartless"
            },
            {
              "name": "Pogo Shovel",
              "g": "Heartless"
            },
            {
              "name": "Parasol Beauty",
              "g": "Heartless"
            },
            {
              "name": "Chief Puff",
              "g": "Heartless"
            },
            {
              "name": "Puffball",
              "g": "Heartless"
            },
            {
              "name": "Chaos Carriage",
              "g": "Heartless"
            },
            {
              "name": "Winterhorn",
              "g": "Heartless"
            },
            {
              "name": "Frost Serpent",
              "g": "Heartless"
            },
            {
              "name": "Vaporfly",
              "g": "Heartless"
            },
            {
              "name": "Sea Sprite",
              "g": "Heartless"
            },
            {
              "name": "Anchor Raider",
              "g": "Heartless"
            },
            {
              "name": "Tireblade",
              "g": "Heartless"
            },
            {
              "name": "Darkside",
              "g": "Heartless"
            },
            {
              "name": "Demon Tide",
              "g": "Heartless"
            },
            {
              "name": "Demon Tower",
              "g": "Heartless"
            },
            {
              "name": "King of Toys",
              "g": "Heartless",
              "st": "Toy Box"
            },
            {
              "name": "Grim Guardianess",
              "g": "Heartless",
              "st": "Kingdom of Corona"
            },
            {
              "name": "Sköll",
              "g": "Heartless",
              "st": "Arendelle"
            },
            {
              "name": "Raging Vulture",
              "g": "Heartless",
              "st": "The Caribbean"
            },
            {
              "name": "Lightning Angler",
              "g": "Heartless",
              "st": "The Caribbean"
            },
            {
              "name": "Darkubes",
              "g": "Heartless",
              "st": "San Fransokyo"
            },
            {
              "name": "Lich",
              "g": "Heartless"
            },
            {
              "name": "Catastrochorus",
              "g": "Heartless"
            },
            {
              "name": "Cherry Flan",
              "g": "Heartless"
            },
            {
              "name": "Strawberry Flan",
              "g": "Heartless"
            },
            {
              "name": "Orange Flan",
              "g": "Heartless"
            },
            {
              "name": "Banana Flan",
              "g": "Heartless"
            },
            {
              "name": "Grape Flan",
              "g": "Heartless"
            },
            {
              "name": "Honeydew Flan",
              "g": "Heartless"
            },
            {
              "name": "Watermelon Flan",
              "g": "Heartless"
            },
            {
              "name": "Dark Inferno χ",
              "g": "Heartless",
              "x": true
            },
            {
              "name": "Darkside",
              "g": "Heartless",
              "x": true
            },
            {
              "name": "Dusk",
              "g": "Nobodies"
            },
            {
              "name": "Sniper",
              "g": "Nobodies"
            },
            {
              "name": "Reaper",
              "g": "Nobodies"
            },
            {
              "name": "Ninja",
              "g": "Nobodies"
            },
            {
              "name": "Gambler",
              "g": "Nobodies"
            },
            {
              "name": "Berserker",
              "g": "Nobodies"
            },
            {
              "name": "Sorcerer",
              "g": "Nobodies"
            },
            {
              "name": "Flood",
              "g": "Unversed"
            },
            {
              "name": "Flowersnake",
              "g": "Unversed"
            },
            {
              "name": "Spiked Turtletoad",
              "g": "Unversed"
            },
            {
              "name": "Turtletoad",
              "g": "Unversed"
            },
            {
              "name": "Lump of Horror",
              "g": "Unversed"
            },
            {
              "name": "Gigas: Power Class",
              "g": "Others"
            },
            {
              "name": "Gigas: Speed Class",
              "g": "Others"
            },
            {
              "name": "Gigas: Gunner Class",
              "g": "Others"
            },
            {
              "name": "Beasts & Bugs",
              "g": "Others"
            },
            {
              "name": "Patchwork Animals",
              "g": "Others"
            },
            {
              "name": "Air Droids",
              "g": "Others"
            },
            {
              "name": "Bouncy Pets",
              "g": "Others"
            },
            {
              "name": "Supreme Smasher",
              "g": "Others"
            },
            {
              "name": "Angelic Amber",
              "g": "Others",
              "st": "Toy Box"
            }
          ]
        },
        {
          "id": "records",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "how"
            }
          ],
          "items": [
            {
              "name": "Kingdom Key / King of Hearts",
              "g": "Shotlocks"
            },
            {
              "name": "Kingdom Key / Ragnarok",
              "g": "Shotlocks"
            },
            {
              "name": "Hero's Origin / Drain Shock",
              "g": "Shotlocks"
            },
            {
              "name": "Hero's Origin / Atomic Deluge",
              "g": "Shotlocks"
            },
            {
              "name": "Shooting Star / Meteor Shower",
              "g": "Shotlocks"
            },
            {
              "name": "Shooting Star / Diving Barrage",
              "g": "Shotlocks"
            },
            {
              "name": "Shooting Star / Cluster Cannonade",
              "g": "Shotlocks"
            },
            {
              "name": "Favorite Deputy / Ghost Horde",
              "g": "Shotlocks"
            },
            {
              "name": "Favorite Deputy / Drill Dive",
              "g": "Shotlocks"
            },
            {
              "name": "Ever After / Shimmering Drops",
              "g": "Shotlocks"
            },
            {
              "name": "Ever After / Spectral Rays",
              "g": "Shotlocks"
            },
            {
              "name": "Happy Gear / Snakebite",
              "g": "Shotlocks"
            },
            {
              "name": "Happy Gear / Warp Trick",
              "g": "Shotlocks"
            },
            {
              "name": "Crystal Snow / Diamond Dust",
              "g": "Shotlocks"
            },
            {
              "name": "Crystal Snow / Frozen Crescents",
              "g": "Shotlocks"
            },
            {
              "name": "Wheel of Fate / Blade Storm",
              "g": "Shotlocks"
            },
            {
              "name": "Wheel of Fate / Flag Rampage",
              "g": "Shotlocks"
            },
            {
              "name": "Nano Gear / Cubic Stream",
              "g": "Shotlocks"
            },
            {
              "name": "Nano Gear / Zone Connector",
              "g": "Shotlocks"
            },
            {
              "name": "Hunny Spout / Hunny Burst",
              "g": "Shotlocks"
            },
            {
              "name": "Hunny Spout / Hunny Drizzle",
              "g": "Shotlocks"
            },
            {
              "name": "Hunny Spout / Sweet Surprise",
              "g": "Shotlocks"
            },
            {
              "name": "Grand Chef / Steam Spiral",
              "g": "Shotlocks"
            },
            {
              "name": "Grand Chef / Fruit Crusher",
              "g": "Shotlocks"
            },
            {
              "name": "Classic Tone / Phantom Rush",
              "g": "Shotlocks"
            },
            {
              "name": "Classic Tone / Noise Flux",
              "g": "Shotlocks"
            },
            {
              "name": "Starlight / Blades of the Round",
              "g": "Shotlocks"
            },
            {
              "name": "Starlight / Union Ragnarok",
              "g": "Shotlocks"
            },
            {
              "name": "Ultima Weapon / Infinity Circle",
              "g": "Shotlocks"
            },
            {
              "name": "Oathkeeper / Sunray Blast",
              "g": "Shotlocks",
              "x": true
            },
            {
              "name": "Oathkeeper / Stellar Inception",
              "g": "Shotlocks",
              "x": true
            },
            {
              "name": "Oblivion / Bladefury Eclipse",
              "g": "Shotlocks",
              "x": true
            },
            {
              "name": "Oblivion / Stellar Inception",
              "g": "Shotlocks",
              "x": true
            },
            {
              "name": "Pirate Ship",
              "g": "Attractions"
            },
            {
              "name": "Mad Tea Cups",
              "g": "Attractions"
            },
            {
              "name": "Blaster Blaze",
              "g": "Attractions"
            },
            {
              "name": "Magic Carousel",
              "g": "Attractions"
            },
            {
              "name": "Splash Run",
              "g": "Attractions"
            },
            {
              "name": "Meow Wow Balloon",
              "g": "Links"
            },
            {
              "name": "8-Bit Blast",
              "g": "Links"
            },
            {
              "name": "King's Flare",
              "g": "Links"
            },
            {
              "name": "Plasma Encounter",
              "g": "Links"
            },
            {
              "name": "Sea Spectacle",
              "g": "Links"
            },
            {
              "name": "Cherry Flan",
              "g": "Missions - The Flantastic Seven"
            },
            {
              "name": "Strawberry Flan",
              "g": "Missions - The Flantastic Seven"
            },
            {
              "name": "Orange Flan",
              "g": "Missions - The Flantastic Seven"
            },
            {
              "name": "Banana Flan",
              "g": "Missions - The Flantastic Seven"
            },
            {
              "name": "Grape Flan",
              "g": "Missions - The Flantastic Seven"
            },
            {
              "name": "Watermelon Flan",
              "g": "Missions - The Flantastic Seven"
            },
            {
              "name": "Honeydew Flan",
              "g": "Missions - The Flantastic Seven"
            },
            {
              "name": "Verum Rex: Beat of Lead",
              "g": "Minigames"
            },
            {
              "name": "Festival Dance",
              "g": "Minigames"
            },
            {
              "name": "Frozen Slider",
              "g": "Minigames"
            },
            {
              "name": "Flash Tracer: Course A",
              "g": "Minigames"
            },
            {
              "name": "Flash Tracer: Course B",
              "g": "Minigames"
            },
            {
              "name": "Tigger's Vegetable Spree",
              "g": "Minigames"
            },
            {
              "name": "Lumpy's Fruit Parade",
              "g": "Minigames"
            },
            {
              "name": "Pooh's Hunny Harvest",
              "g": "Minigames"
            }
          ]
        },
        {
          "id": "reports",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "how"
            }
          ],
          "items": [
            {
              "name": "Secret Report 1"
            },
            {
              "name": "Secret Report 2"
            },
            {
              "name": "Secret Report 3"
            },
            {
              "name": "Secret Report 4"
            },
            {
              "name": "Secret Report 5"
            },
            {
              "name": "Secret Report 6"
            },
            {
              "name": "Secret Report 7"
            },
            {
              "name": "Secret Report 8"
            },
            {
              "name": "Secret Report 9"
            },
            {
              "name": "Secret Report 10"
            },
            {
              "name": "Secret Report 11"
            },
            {
              "name": "Secret Report 12"
            },
            {
              "name": "Secret Report 13"
            }
          ]
        },
        {
          "id": "charfiles",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "how"
            }
          ],
          "items": [
            {
              "name": "Sora",
              "g": "Main Characters",
              "st": "Olympus"
            },
            {
              "name": "Donald Duck",
              "g": "Main Characters",
              "st": "Olympus"
            },
            {
              "name": "Goofy",
              "g": "Main Characters",
              "st": "Olympus"
            },
            {
              "name": "Jiminy Cricket",
              "g": "Main Characters",
              "st": "Olympus"
            },
            {
              "name": "King Mickey",
              "g": "Main Characters",
              "st": "Olympus"
            },
            {
              "name": "Riku",
              "g": "Main Characters",
              "st": "Olympus"
            },
            {
              "name": "Kairi",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Aqua",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Ventus",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Terra",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Axel / Lea",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Roxas",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Xion",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Naminé",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Riku Replica",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Master Xehanort",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Young Xehanort",
              "g": "Main Characters",
              "st": "Toy Box"
            },
            {
              "name": "Terra-Xehanort",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Ansem",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Xemnas",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Vanitas",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Xigbar",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Vexen/Even",
              "g": "Main Characters",
              "st": "Toy Box"
            },
            {
              "name": "Saïx",
              "g": "Main Characters",
              "st": "Toy Box"
            },
            {
              "name": "Demyx",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Luxord",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Marluxia",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Larxene",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Dark Riku",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Anti-Aqua",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Ansem the Wise",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Ienzo",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Dilan",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Aeleus",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Lingering Will",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Master Eraqus",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "The Boy in White",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "The Boy in Black",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Chirithy",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "? ? ?",
              "g": "Main Characters",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Yen Sid",
              "g": "Everyone Else",
              "st": "Olympus"
            },
            {
              "name": "Chip",
              "g": "Everyone Else",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Dale",
              "g": "Everyone Else",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Maleficent",
              "g": "Everyone Else",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Pete",
              "g": "Everyone Else",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Queen Minnie",
              "g": "Everyone Else",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Daisy Duck",
              "g": "Everyone Else",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Pluto",
              "g": "Everyone Else",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Moogles",
              "g": "Everyone Else",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Wreck-It Ralph",
              "g": "Everyone Else",
              "st": "Toy Box"
            },
            {
              "name": "Simba",
              "g": "Everyone Else",
              "st": "Monstropolis"
            },
            {
              "name": "Stitch",
              "g": "Everyone Else",
              "st": "San Fransokyo"
            },
            {
              "name": "Ariel",
              "g": "Everyone Else"
            },
            {
              "name": "Hercules",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Megara",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Philoctetes",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Pegasus",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Zeus",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Hermes",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Apollo",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Athena",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Hades",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Rock Titan",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Ice Titan",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Lava Titan",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Tornado Titan",
              "g": "Olympus",
              "st": true
            },
            {
              "name": "Hayner",
              "g": "Twilight Town",
              "st": true
            },
            {
              "name": "Pence",
              "g": "Twilight Town",
              "st": true
            },
            {
              "name": "Olette",
              "g": "Twilight Town",
              "st": true
            },
            {
              "name": "Scrooge McDuck",
              "g": "Twilight Town",
              "st": true
            },
            {
              "name": "Little Chef",
              "g": "Twilight Town",
              "st": true
            },
            {
              "name": "Huey",
              "g": "Twilight Town",
              "st": true
            },
            {
              "name": "Dewey",
              "g": "Twilight Town",
              "st": true
            },
            {
              "name": "Louie",
              "g": "Twilight Town",
              "st": true
            },
            {
              "name": "Merlin",
              "g": "Twilight Town",
              "st": "The Hundred Acre Wood"
            },
            {
              "name": "Sora",
              "g": "Toy Box",
              "st": true
            },
            {
              "name": "Donald Duck",
              "g": "Toy Box",
              "st": true
            },
            {
              "name": "Goofy",
              "g": "Toy Box",
              "st": true
            },
            {
              "name": "Woody",
              "g": "Toy Box",
              "st": true
            },
            {
              "name": "Buzz",
              "g": "Toy Box",
              "st": true
            },
            {
              "name": "Rex",
              "g": "Toy Box",
              "st": true
            },
            {
              "name": "Hamm",
              "g": "Toy Box",
              "st": true
            },
            {
              "name": "Little Green Men",
              "g": "Toy Box",
              "st": true
            },
            {
              "name": "Green Army Men",
              "g": "Toy Box",
              "st": true
            },
            {
              "name": "Rapunzel",
              "g": "Kingdom of Corona",
              "st": true
            },
            {
              "name": "Flynn Rider",
              "g": "Kingdom of Corona",
              "st": true
            },
            {
              "name": "Pascal",
              "g": "Kingdom of Corona",
              "st": true
            },
            {
              "name": "Maximus",
              "g": "Kingdom of Corona",
              "st": true
            },
            {
              "name": "Mother Gothel",
              "g": "Kingdom of Corona",
              "st": true
            },
            {
              "name": "Sora",
              "g": "Monstropolis",
              "st": true
            },
            {
              "name": "Donald Duck",
              "g": "Monstropolis",
              "st": true
            },
            {
              "name": "Goofy",
              "g": "Monstropolis",
              "st": true
            },
            {
              "name": "Sulley",
              "g": "Monstropolis",
              "st": true
            },
            {
              "name": "Mike",
              "g": "Monstropolis",
              "st": true
            },
            {
              "name": "Boo",
              "g": "Monstropolis",
              "st": true
            },
            {
              "name": "Randall",
              "g": "Monstropolis",
              "st": true
            },
            {
              "name": "CDA Agent",
              "g": "Monstropolis",
              "st": true
            },
            {
              "name": "Elsa",
              "g": "Arendelle",
              "st": true
            },
            {
              "name": "Anna",
              "g": "Arendelle",
              "st": true
            },
            {
              "name": "Olaf",
              "g": "Arendelle",
              "st": true
            },
            {
              "name": "Kristoff",
              "g": "Arendelle",
              "st": true
            },
            {
              "name": "Sven",
              "g": "Arendelle",
              "st": true
            },
            {
              "name": "Marshmallow",
              "g": "Arendelle",
              "st": true
            },
            {
              "name": "Hans",
              "g": "Arendelle",
              "st": true
            },
            {
              "name": "Sora",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Donald Duck",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Goofy",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Jack Sparrow",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Will Turner",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Elizabeth Swann",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Hector Barbossa",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Tia Dalma",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Joshamee Gibbs",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Cutler Beckett",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Davy Jones",
              "g": "The Caribbean",
              "st": true
            },
            {
              "name": "Sora",
              "g": "San Fransokyo",
              "st": true
            },
            {
              "name": "Hiro Hamada",
              "g": "San Fransokyo",
              "st": true
            },
            {
              "name": "Baymax",
              "g": "San Fransokyo",
              "st": true
            },
            {
              "name": "Go Go Tamago",
              "g": "San Fransokyo",
              "st": true
            },
            {
              "name": "Honey Lemon",
              "g": "San Fransokyo",
              "st": true
            },
            {
              "name": "Wasabi",
              "g": "San Fransokyo",
              "st": true
            },
            {
              "name": "Fred",
              "g": "San Fransokyo",
              "st": true
            },
            {
              "name": "Dark Baymax",
              "g": "San Fransokyo",
              "st": true
            },
            {
              "name": "Winnie the Pooh",
              "g": "The Hundred Acre Wood",
              "st": true
            },
            {
              "name": "Piglet",
              "g": "The Hundred Acre Wood",
              "st": true
            },
            {
              "name": "Rabbit",
              "g": "The Hundred Acre Wood",
              "st": true
            },
            {
              "name": "Tigger",
              "g": "The Hundred Acre Wood",
              "st": true
            },
            {
              "name": "Roo",
              "g": "The Hundred Acre Wood",
              "st": true
            },
            {
              "name": "Lumpy",
              "g": "The Hundred Acre Wood",
              "st": true
            },
            {
              "name": "Gopher",
              "g": "The Hundred Acre Wood",
              "st": true
            },
            {
              "name": "Leon",
              "g": "Re Mind"
            },
            {
              "name": "Aerith",
              "g": "Re Mind"
            },
            {
              "name": "Yuffie",
              "g": "Re Mind"
            },
            {
              "name": "Cid",
              "g": "Re Mind"
            },
            {
              "name": "Fairy Godmother",
              "g": "Re Mind"
            },
            {
              "name": "Xehanort",
              "g": "Re Mind"
            },
            {
              "name": "? ? ?",
              "g": "Re Mind"
            },
            {
              "name": "? ? ?",
              "g": "Re Mind"
            },
            {
              "name": "? ? ?",
              "g": "Re Mind"
            },
            {
              "name": "? ? ?",
              "g": "Re Mind"
            },
            {
              "name": "? ? ?",
              "g": "Re Mind"
            },
            {
              "name": "Yozora",
              "g": "Re Mind"
            }
          ],
          "groupsClosed": true
        },
        {
          "id": "glossary",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "how"
            }
          ],
          "items": [
            {
              "name": "Keyblades",
              "st": "Olympus"
            },
            {
              "name": "Keyblade Masters",
              "st": "Olympus"
            },
            {
              "name": "The Keyblade War",
              "st": "Olympus"
            },
            {
              "name": "The χ-blade",
              "st": "Scala ad Caelum"
            },
            {
              "name": "Heartless",
              "st": "Olympus"
            },
            {
              "name": "Nobodies",
              "st": "Olympus"
            },
            {
              "name": "Unversed",
              "st": "Monstropolis"
            },
            {
              "name": "Dream Eaters",
              "st": "Olympus"
            },
            {
              "name": "Organization XIII",
              "st": "Olympus"
            },
            {
              "name": "The Real Organization XIII",
              "st": "Scala ad Caelum"
            },
            {
              "name": "The Three Realms",
              "st": "Olympus"
            },
            {
              "name": "Datascapes",
              "st": "Olympus"
            },
            {
              "name": "Order",
              "st": "Toy Box"
            },
            {
              "name": "The Power of Waking",
              "st": "Olympus"
            },
            {
              "name": "Lost Memories",
              "st": "Olympus"
            },
            {
              "name": "Ansem's Code",
              "st": "Olympus"
            },
            {
              "name": "The Replica Program",
              "st": "Scala ad Caelum"
            },
            {
              "name": "The Black Box",
              "st": "Olympus"
            },
            {
              "name": "The Old Words",
              "st": "Olympus"
            },
            {
              "name": "Coat that Wards Darkness"
            },
            {
              "name": "Mark of Mastery Examination"
            },
            {
              "name": "No. i"
            },
            {
              "name": "Tear in the Fabric of Time"
            },
            {
              "name": "Young Xehanort's Experiments"
            },
            {
              "name": "Recusant's Sigil"
            },
            {
              "name": "The Promise with Terra"
            },
            {
              "name": "Dive into Sora's Dream"
            }
          ]
        },
        {
          "id": "classic",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "world"
            },
            {
              "k": "area"
            },
            {
              "k": "loc"
            }
          ],
          "items": [
            {
              "name": "Giantland",
              "st": "Twilight Town"
            },
            {
              "name": "Mickey, The Mail Pilot"
            },
            {
              "name": "The Musical Farmer"
            },
            {
              "name": "Building A Building"
            },
            {
              "name": "The Mad Doctor"
            },
            {
              "name": "Mickey Cuts Up"
            },
            {
              "name": "Taxi Troubles"
            },
            {
              "name": "The Barnyard Battle"
            },
            {
              "name": "The Wayward Canary"
            },
            {
              "name": "Camping Out"
            },
            {
              "name": "The Karnival Kid"
            },
            {
              "name": "How to Play Golf"
            },
            {
              "name": "Mickey's Circus"
            },
            {
              "name": "Barnyard Sports"
            },
            {
              "name": "The Klondike Kid"
            },
            {
              "name": "Mickey's Kitten Catch"
            },
            {
              "name": "Fishin' Frenzy"
            },
            {
              "name": "Beach Party"
            },
            {
              "name": "Mickey's Prison Escape"
            },
            {
              "name": "Cast Out to Sea"
            },
            {
              "name": "How to Play Baseball"
            },
            {
              "name": "Mickey's Mechanical Man"
            },
            {
              "name": "Mickey Steps Out"
            }
          ]
        }
      ]
    },
    {
      "id": "synthesis",
      "sections": [
        {
          "id": "synthrecipes",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "mats"
            },
            {
              "k": "how"
            }
          ],
          "items": [
            {
              "name": "Mega-Potion"
            },
            {
              "name": "Ether"
            },
            {
              "name": "Hi-Ether"
            },
            {
              "name": "Mega-Ether"
            },
            {
              "name": "Refocuser"
            },
            {
              "name": "Hi-Refocuser"
            },
            {
              "name": "Elixir"
            },
            {
              "name": "Megalixir"
            },
            {
              "name": "Strength Boost"
            },
            {
              "name": "Magic Boost"
            },
            {
              "name": "Defense Boost"
            },
            {
              "name": "AP Boost"
            },
            {
              "name": "Ultima Weapon",
              "gives": [
                {
                  "sec": "keyblades",
                  "name": "Ultima Weapon",
                  "check": "got"
                }
              ]
            },
            {
              "name": "Warhammer+"
            },
            {
              "name": "Astrolabe+"
            },
            {
              "name": "Heartless Maul"
            },
            {
              "name": "Heartless Maul+"
            },
            {
              "name": "Save the Queen"
            },
            {
              "name": "Save the Queen+"
            },
            {
              "name": "Clockwork Shield+"
            },
            {
              "name": "Aegis Shield+"
            },
            {
              "name": "Nobody Guard"
            },
            {
              "name": "Nobody Guard+"
            },
            {
              "name": "Save the King"
            },
            {
              "name": "Save the King+"
            },
            {
              "name": "Buster Band"
            },
            {
              "name": "Buster Band+"
            },
            {
              "name": "Fire Bangle"
            },
            {
              "name": "Fira Bangle"
            },
            {
              "name": "Firaga Bangle"
            },
            {
              "name": "Firaza Bangle"
            },
            {
              "name": "Fire Chain"
            },
            {
              "name": "Blizzard Choker"
            },
            {
              "name": "Blizzara Choker"
            },
            {
              "name": "Blizzaga Choker"
            },
            {
              "name": "Blizzaza Choker"
            },
            {
              "name": "Blizzard Chain"
            },
            {
              "name": "Thunder Trinket"
            },
            {
              "name": "Thundara Trinket"
            },
            {
              "name": "Thundaga Trinket"
            },
            {
              "name": "Thundaza Trinket"
            },
            {
              "name": "Thunder Chain"
            },
            {
              "name": "Shadow Anklet"
            },
            {
              "name": "Dark Anklet"
            },
            {
              "name": "Midnight Anklet"
            },
            {
              "name": "Chaos Anklet"
            },
            {
              "name": "Dark Chain"
            },
            {
              "name": "Elven Bandanna"
            },
            {
              "name": "Divine Bandanna"
            },
            {
              "name": "Aqua Chaplet"
            },
            {
              "name": "Wind Fan"
            },
            {
              "name": "Storm Fan"
            },
            {
              "name": "Aero Armlet"
            },
            {
              "name": "Acrisius"
            },
            {
              "name": "Acrisius+"
            },
            {
              "name": "Cosmic Chain"
            },
            {
              "name": "Petite Ribbon"
            },
            {
              "name": "Firefighter Rosette"
            },
            {
              "name": "Umbrella Rosette"
            },
            {
              "name": "Mask Rosette"
            },
            {
              "name": "Snowman Rosette"
            },
            {
              "name": "Insulator Rosette"
            },
            {
              "name": "Ability Ring+"
            },
            {
              "name": "Technician's Ring+"
            },
            {
              "name": "Skill Ring+"
            },
            {
              "name": "Cosmic Ring"
            },
            {
              "name": "Phantom Ring"
            },
            {
              "name": "Orichalcum Ring"
            },
            {
              "name": "Sorcerer's Ring"
            },
            {
              "name": "Wisdom Ring"
            },
            {
              "name": "Soldier's Earring"
            },
            {
              "name": "Fencer's Earring"
            },
            {
              "name": "Mage's Earring"
            },
            {
              "name": "Slayer's Earring"
            },
            {
              "name": "Moon Amulet"
            },
            {
              "name": "Star Charm"
            },
            {
              "name": "Draw Ring"
            },
            {
              "name": "Blazing Crystal"
            },
            {
              "name": "Frost Crystal"
            },
            {
              "name": "Lightning Crystal"
            },
            {
              "name": "Lucid Crystal"
            },
            {
              "name": "Pulsing Crystal"
            },
            {
              "name": "Writhing Crystal"
            },
            {
              "name": "Mythril Shard"
            },
            {
              "name": "Mythril Stone"
            },
            {
              "name": "Mythril Gem"
            },
            {
              "name": "Mythril Crystal"
            },
            {
              "name": "Soothing Crystal"
            }
          ]
        },
        {
          "id": "synthmats",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "source"
            }
          ],
          "items": [
            {
              "name": "Blazing Shard"
            },
            {
              "name": "Blazing Stone"
            },
            {
              "name": "Blazing Gem"
            },
            {
              "name": "Blazing Crystal"
            },
            {
              "name": "Frost Shard"
            },
            {
              "name": "Frost Stone"
            },
            {
              "name": "Frost Gem"
            },
            {
              "name": "Frost Crystal"
            },
            {
              "name": "Lightning Shard"
            },
            {
              "name": "Lightning Stone"
            },
            {
              "name": "Lightning Gem"
            },
            {
              "name": "Lightning Crystal"
            },
            {
              "name": "Lucid Shard"
            },
            {
              "name": "Lucid Stone"
            },
            {
              "name": "Lucid Gem"
            },
            {
              "name": "Lucid Crystal"
            },
            {
              "name": "Pulsing Shard"
            },
            {
              "name": "Pulsing Stone"
            },
            {
              "name": "Pulsing Gem"
            },
            {
              "name": "Pulsing Crystal"
            },
            {
              "name": "Writhing Shard"
            },
            {
              "name": "Writhing Stone"
            },
            {
              "name": "Writhing Gem"
            },
            {
              "name": "Writhing Crystal"
            },
            {
              "name": "Betwixt Shard"
            },
            {
              "name": "Betwixt Stone"
            },
            {
              "name": "Betwixt Gem"
            },
            {
              "name": "Betwixt Crystal"
            },
            {
              "name": "Twilight Shard"
            },
            {
              "name": "Twilight Stone"
            },
            {
              "name": "Twilight Gem"
            },
            {
              "name": "Twilight Crystal"
            },
            {
              "name": "Mythril Shard"
            },
            {
              "name": "Mythril Stone"
            },
            {
              "name": "Mythril Gem"
            },
            {
              "name": "Mythril Crystal"
            },
            {
              "name": "Sinister Shard"
            },
            {
              "name": "Sinister Stone"
            },
            {
              "name": "Sinister Gem"
            },
            {
              "name": "Sinister Crystal"
            },
            {
              "name": "Soothing Shard"
            },
            {
              "name": "Soothing Stone"
            },
            {
              "name": "Soothing Gem"
            },
            {
              "name": "Soothing Crystal"
            },
            {
              "name": "Wellspring Shard"
            },
            {
              "name": "Wellspring Stone"
            },
            {
              "name": "Wellspring Gem"
            },
            {
              "name": "Wellspring Crystal"
            },
            {
              "name": "Hungry Shard"
            },
            {
              "name": "Hungry Stone"
            },
            {
              "name": "Hungry Gem"
            },
            {
              "name": "Hungry Crystal"
            },
            {
              "name": "Fluorite"
            },
            {
              "name": "Damascus"
            },
            {
              "name": "Adamantite"
            },
            {
              "name": "Electrum"
            },
            {
              "name": "Evanescent Crystal"
            },
            {
              "name": "Illusory Crystal"
            },
            {
              "name": "Orichalcum"
            },
            {
              "name": "Orichalcum+"
            }
          ]
        },
        {
          "id": "collector",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "reward"
            }
          ],
          "items": [
            {
              "name": "Obtain 1 material type",
              "need": 1
            },
            {
              "name": "Obtain 2 material types",
              "need": 2
            },
            {
              "name": "Obtain 4 material types",
              "need": 4
            },
            {
              "name": "Obtain 6 material types",
              "need": 6
            },
            {
              "name": "Obtain 8 material types",
              "need": 8
            },
            {
              "name": "Obtain 10 material types",
              "need": 10
            },
            {
              "name": "Obtain 12 material types",
              "need": 12
            },
            {
              "name": "Obtain 15 material types",
              "need": 15
            },
            {
              "name": "Obtain 18 material types",
              "need": 18
            },
            {
              "name": "Obtain 20 material types",
              "need": 20
            },
            {
              "name": "Obtain 22 material types",
              "need": 22
            },
            {
              "name": "Obtain 25 material types",
              "need": 25
            },
            {
              "name": "Obtain 28 material types",
              "need": 28
            },
            {
              "name": "Obtain 30 material types",
              "need": 30
            },
            {
              "name": "Obtain 32 material types",
              "need": 32
            },
            {
              "name": "Obtain 35 material types",
              "need": 35
            },
            {
              "name": "Obtain 38 material types",
              "need": 38
            },
            {
              "name": "Obtain 40 material types",
              "need": 40
            },
            {
              "name": "Obtain 42 material types",
              "need": 42
            },
            {
              "name": "Obtain 45 material types",
              "need": 45
            },
            {
              "name": "Obtain 48 material types",
              "need": 48
            },
            {
              "name": "Obtain 50 material types",
              "need": 50
            },
            {
              "name": "Obtain 52 material types",
              "need": 52
            },
            {
              "name": "Obtain 55 material types",
              "need": 55
            },
            {
              "name": "Obtain 58 material types",
              "need": 58
            },
            {
              "name": "Obtain all material types",
              "need": "all"
            },
            {
              "name": "Obtain a total of 50 materials"
            },
            {
              "name": "Obtain a total of 100 materials"
            },
            {
              "name": "Obtain a total of 250 materials"
            },
            {
              "name": "Obtain a total of 500 materials"
            },
            {
              "name": "Obtain a total of 1000 materials"
            },
            {
              "name": "Obtain all  materials",
              "need": "* Shard"
            },
            {
              "name": "Obtain all  materials",
              "need": "* Stone"
            },
            {
              "name": "Obtain all  materials",
              "need": "* Gem"
            },
            {
              "name": "Obtain all  materials",
              "need": "* Crystal"
            },
            {
              "name": "Obtain all Blazing materials",
              "need": "Blazing *"
            },
            {
              "name": "Obtain all Frost materials",
              "need": "Frost *"
            },
            {
              "name": "Obtain all Lightning materials",
              "need": "Lightning *"
            },
            {
              "name": "Obtain all Lucid materials",
              "need": "Lucid *"
            },
            {
              "name": "Obtain all Soothing materials",
              "need": "Soothing *"
            },
            {
              "name": "Obtain all Pulsing materials",
              "need": "Pulsing *"
            },
            {
              "name": "Obtain all Writhing materials",
              "need": "Writhing *"
            },
            {
              "name": "Obtain all Betwixt materials",
              "need": "Betwixt *"
            },
            {
              "name": "Obtain all Twilight materials",
              "need": "Twilight *"
            },
            {
              "name": "Obtain all Sinister materials",
              "need": "Sinister *"
            },
            {
              "name": "Obtain all Mythril materials",
              "need": "Mythril *"
            },
            {
              "name": "Obtain all Wellspring materials",
              "need": "Wellspring *"
            },
            {
              "name": "Obtain all Hungry materials",
              "need": "Hungry *"
            },
            {
              "name": "Obtain 30 Blazing Shards"
            },
            {
              "name": "Obtain 25 Blazing Stones"
            },
            {
              "name": "Obtain 20 Blazing Gems"
            },
            {
              "name": "Obtain 30 Frost Shards"
            },
            {
              "name": "Obtain 25 Frost Stones"
            },
            {
              "name": "Obtain 20 Frost Gems"
            },
            {
              "name": "Obtain 30 Lightning Shards"
            },
            {
              "name": "Obtain 25 Lightning Stones"
            },
            {
              "name": "Obtain 20 Lightning Gems"
            },
            {
              "name": "Obtain 30 Lucid Shards"
            },
            {
              "name": "Obtain 25 Lucid Stones"
            },
            {
              "name": "Obtain 20 Lucid Gems"
            },
            {
              "name": "Obtain 30 Soothing Shards"
            },
            {
              "name": "Obtain 25 Soothing Stones"
            },
            {
              "name": "Obtain 20 Soothing Gems"
            },
            {
              "name": "Obtain 30 Pulsing Shards"
            },
            {
              "name": "Obtain 25 Pulsing Stones"
            },
            {
              "name": "Obtain 20 Pulsing Gems"
            },
            {
              "name": "Obtain 30 Writhing Shards"
            },
            {
              "name": "Obtain 25 Writhing Stones"
            },
            {
              "name": "Obtain 20 Writhing Gems"
            },
            {
              "name": "Obtain 30 Betwixt Shards"
            },
            {
              "name": "Obtain 25 Betwixt Stones"
            },
            {
              "name": "Obtain 20 Betwixt Gems"
            },
            {
              "name": "Obtain 30 Twilight Shards"
            },
            {
              "name": "Obtain 25 Twilight Stones"
            },
            {
              "name": "Obtain 20 Twilight Gems"
            },
            {
              "name": "Obtain 30 Sinister Shards"
            },
            {
              "name": "Obtain 25 Sinister Stones"
            },
            {
              "name": "Obtain 20 Sinister Gems"
            },
            {
              "name": "Obtain all rank C Materials"
            },
            {
              "name": "Obtain all rank B Materials"
            },
            {
              "name": "Obtain all rank A Materials"
            },
            {
              "name": "Obtain all rank S Materials"
            }
          ],
          "autoCount": {
            "from": "synthmats",
            "key": "need"
          }
        }
      ]
    },
    {
      "id": "sidequests",
      "sections": [
        {
          "id": "flan",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "world"
            },
            {
              "k": "area"
            },
            {
              "k": "reward"
            }
          ],
          "items": [
            {
              "name": "Cherry"
            },
            {
              "name": "Strawberry"
            },
            {
              "name": "Orange"
            },
            {
              "name": "Banana"
            },
            {
              "name": "Grape"
            },
            {
              "name": "Honeydew"
            },
            {
              "name": "Watermelon"
            }
          ]
        },
        {
          "id": "ingredients",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "loc"
            }
          ],
          "items": [
            {
              "name": "Veal"
            },
            {
              "name": "Beef"
            },
            {
              "name": "Quail"
            },
            {
              "name": "Filet Mignon"
            },
            {
              "name": "Crab"
            },
            {
              "name": "Scallop"
            },
            {
              "name": "Lobster"
            },
            {
              "name": "Sole"
            },
            {
              "name": "Eel"
            },
            {
              "name": "Sea Bass"
            },
            {
              "name": "Mussel"
            },
            {
              "name": "Cod"
            },
            {
              "name": "Pumpkin"
            },
            {
              "name": "Zucchini"
            },
            {
              "name": "Onion"
            },
            {
              "name": "Tomato"
            },
            {
              "name": "Eggplant"
            },
            {
              "name": "Carrot"
            },
            {
              "name": "Garlic"
            },
            {
              "name": "Celery"
            },
            {
              "name": "Morel"
            },
            {
              "name": "Porcini"
            },
            {
              "name": "Chanterelle"
            },
            {
              "name": "Portobello"
            },
            {
              "name": "Black Truffle"
            },
            {
              "name": "King Oyster Mushroom"
            },
            {
              "name": "Black Trumpet"
            },
            {
              "name": "Miller Mushroom"
            },
            {
              "name": "Cloves"
            },
            {
              "name": "Rosemary"
            },
            {
              "name": "Thyme"
            },
            {
              "name": "Bay Leaf"
            },
            {
              "name": "Basil"
            },
            {
              "name": "Dill"
            },
            {
              "name": "Parsley"
            },
            {
              "name": "Saffron"
            },
            {
              "name": "Apricot"
            },
            {
              "name": "Gooseberry"
            },
            {
              "name": "Lemon"
            },
            {
              "name": "Orange"
            },
            {
              "name": "Raspberry"
            },
            {
              "name": "Pear"
            },
            {
              "name": "Blackberry"
            },
            {
              "name": "Apple"
            },
            {
              "name": "Cheese"
            },
            {
              "name": "Chocolate"
            },
            {
              "name": "Caviar"
            },
            {
              "name": "Butter"
            },
            {
              "name": "Olive Oil"
            },
            {
              "name": "Cornichon"
            },
            {
              "name": "Rice"
            },
            {
              "name": "Honey"
            },
            {
              "name": "Sour Cherry"
            },
            {
              "name": "Strawberry"
            },
            {
              "name": "Blood Orange"
            },
            {
              "name": "Banana"
            },
            {
              "name": "Grapes"
            },
            {
              "name": "Melon"
            },
            {
              "name": "Watermelon"
            }
          ]
        },
        {
          "id": "recipecol",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "mats"
            }
          ],
          "items": [
            {
              "name": "Mushroom Terrine",
              "g": "Starters"
            },
            {
              "name": "Scallop Poêlé",
              "g": "Starters"
            },
            {
              "name": "Ratatouille",
              "g": "Starters"
            },
            {
              "name": "Lobster Mousse",
              "g": "Starters"
            },
            {
              "name": "Caprese Salad",
              "g": "Starters"
            },
            {
              "name": "Consommé",
              "g": "Soup"
            },
            {
              "name": "Pumpkin Velouté",
              "g": "Soup"
            },
            {
              "name": "Carrot Potage",
              "g": "Soup"
            },
            {
              "name": "Crab Bisque",
              "g": "Soup"
            },
            {
              "name": "Cold Tomato Soup",
              "g": "Soup"
            },
            {
              "name": "Sole Meunière",
              "g": "Fish"
            },
            {
              "name": "Eel Matelote",
              "g": "Fish"
            },
            {
              "name": "Bouillabaisse",
              "g": "Fish"
            },
            {
              "name": "Sea Bass en Papillote",
              "g": "Fish"
            },
            {
              "name": "Seafood Tartare",
              "g": "Fish"
            },
            {
              "name": "Sea Bass Poêlé",
              "g": "Fish"
            },
            {
              "name": "Sweetbread Poêlé",
              "g": "Meat"
            },
            {
              "name": "Beef Sauté",
              "g": "Meat"
            },
            {
              "name": "Beef Bourguignon",
              "g": "Meat"
            },
            {
              "name": "Stuffed Quail",
              "g": "Meat"
            },
            {
              "name": "Filet Mignon Poêlé",
              "g": "Meat"
            },
            {
              "name": "Chocolate Mousse",
              "g": "Dessert"
            },
            {
              "name": "Fresh Fruit Compote",
              "g": "Dessert"
            },
            {
              "name": "Crêpes Suzette",
              "g": "Dessert"
            },
            {
              "name": "Berries au Fromage",
              "g": "Dessert"
            },
            {
              "name": "Warm Banana Soufflé",
              "g": "Dessert"
            },
            {
              "name": "Fruit Gelée",
              "g": "Dessert"
            },
            {
              "name": "Tarte aux Fruits",
              "g": "Dessert"
            }
          ]
        },
        {
          "id": "photo",
          "cols": [
            {
              "k": "num"
            },
            {
              "k": "name",
              "name": true
            },
            {
              "k": "cond"
            },
            {
              "k": "loc"
            }
          ],
          "items": [
            {
              "name": "Firefighter Rosette"
            },
            {
              "name": "Umbrella Rosette"
            },
            {
              "name": "Mask Rosette"
            },
            {
              "name": "Cosmic Ring"
            },
            {
              "name": "Soldier's Earring"
            },
            {
              "name": "Mage's Earring"
            },
            {
              "name": "Moon Amulet"
            },
            {
              "name": "Fire Chain"
            },
            {
              "name": "Thunder Chain"
            },
            {
              "name": "Draw Ring"
            },
            {
              "name": "Insulator Rosette"
            },
            {
              "name": "Blizzard Chain"
            },
            {
              "name": "Snowman Rosette"
            },
            {
              "name": "Fencer's Earring"
            },
            {
              "name": "Slayer's Earring"
            },
            {
              "name": "Star Charm"
            },
            {
              "name": "Aero Armlet"
            },
            {
              "name": "Aqua Chaplet"
            },
            {
              "name": "Dark Chain"
            },
            {
              "name": "Petite Ribbon"
            }
          ]
        }
      ]
    },
    {
      "id": "keyblades",
      "sections": [
        {
          "id": "keyblades",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "how"
            },
            {
              "k": "form"
            }
          ],
          "checks": [
            {
              "k": "got",
              "th": "th-keyblades-got"
            },
            {
              "k": "max",
              "th": "th-keyblades-max"
            }
          ],
          "items": [
            {
              "name": "Kingdom Key"
            },
            {
              "name": "Hero's Origin"
            },
            {
              "name": "Shooting Star"
            },
            {
              "name": "Favorite Deputy"
            },
            {
              "name": "Ever After"
            },
            {
              "name": "Happy Gear"
            },
            {
              "name": "Crystal Snow"
            },
            {
              "name": "Wheel of Fate"
            },
            {
              "name": "Nano Gear"
            },
            {
              "name": "Hunny Spout"
            },
            {
              "name": "Starlight"
            },
            {
              "name": "Grand Chef"
            },
            {
              "name": "Classic Tone"
            },
            {
              "name": "Ultima Weapon"
            },
            {
              "name": "Oathkeeper"
            },
            {
              "name": "Oblivion"
            }
          ]
        },
        {
          "id": "oriplus",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "src"
            },
            {
              "k": "how"
            }
          ],
          "autoCount": {
            "from": "lucky",
            "key": "need"
          },
          "items": [
            {
              "name": "The Final World chest"
            },
            {
              "name": "Exile Island chest"
            },
            {
              "name": "80 Lucky Emblems",
              "need": 80
            },
            {
              "name": "Flantastic Seven"
            },
            {
              "name": "Frozen Slider crystals"
            },
            {
              "name": "Omega Machina"
            },
            {
              "name": "Prize postcard"
            }
          ]
        }
      ]
    },
    {
      "id": "endgame",
      "sections": [
        {
          "id": "battlegates",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "area"
            },
            {
              "k": "reward"
            }
          ],
          "items": [
            {
              "name": "Battlegate 1",
              "g": "Olympus"
            },
            {
              "name": "Battlegate 2",
              "g": "Olympus"
            },
            {
              "name": "Battlegate 3",
              "g": "Twilight Town"
            },
            {
              "name": "Battlegate 4",
              "g": "Toy Box"
            },
            {
              "name": "Battlegate 5",
              "g": "Toy Box"
            },
            {
              "name": "Battlegate 6",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Battlegate 7",
              "g": "Kingdom of Corona"
            },
            {
              "name": "Battlegate 8",
              "g": "Monstropolis"
            },
            {
              "name": "Battlegate 9",
              "g": "Arendelle"
            },
            {
              "name": "Battlegate 10",
              "g": "The Caribbean"
            },
            {
              "name": "Battlegate 11",
              "g": "San Fransokyo"
            },
            {
              "name": "Battlegate 12",
              "g": "San Fransokyo"
            },
            {
              "name": "Battlegate 13",
              "g": "The Keyblade Graveyard"
            },
            {
              "name": "Battlegate 14",
              "g": "The Keyblade Graveyard"
            },
            {
              "name": "Battlegate 0",
              "g": "The Keyblade Graveyard"
            }
          ]
        },
        {
          "id": "databattles",
          "cols": [
            {
              "k": "name",
              "name": true
            }
          ],
          "items": [
            {
              "name": "Data Vanitas",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Dark Riku",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Xigbar",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Saïx",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Luxord",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Marluxia",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Larxene",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Terra-Xehanort",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Young Xehanort",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Ansem",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Xemnas",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Xion",
              "g": "Limitcut Episode"
            },
            {
              "name": "Data Master Xehanort",
              "g": "Limitcut Episode"
            },
            {
              "name": "Yozora",
              "g": "Secret Episode"
            }
          ]
        },
        {
          "id": "ezmerits",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "how"
            }
          ],
          "items": [
            {
              "name": "Aerial Challenge"
            },
            {
              "name": "Rage Form Challenge"
            },
            {
              "name": "Link Challenge"
            },
            {
              "name": "Icebreaker Challenge"
            },
            {
              "name": "Gigas Challenge"
            },
            {
              "name": "Sky Walk Challenge"
            },
            {
              "name": "Schwarzgeist Challenge"
            },
            {
              "name": "Bowling Challenge"
            },
            {
              "name": "Survival Challenge"
            }
          ]
        },
        {
          "id": "promerits",
          "groupsClosed": true,
          "score": {
            "max": "pts",
            "codes": [
              {
                "k": "default",
                "stars": 5
              },
              {
                "k": "zerodef",
                "stars": 4
              },
              {
                "k": "hpslip",
                "stars": 3
              },
              {
                "k": "mpslip",
                "stars": 4
              },
              {
                "k": "noshot",
                "stars": 2
              },
              {
                "k": "nocure",
                "stars": 5
              },
              {
                "k": "noitems",
                "stars": 3
              },
              {
                "k": "nolinks",
                "stars": 2
              },
              {
                "k": "noform",
                "stars": 4
              },
              {
                "k": "noattr",
                "stars": 1
              },
              {
                "k": "noteam",
                "stars": 1
              },
              {
                "k": "nokupo",
                "stars": 2
              },
              {
                "k": "ablimit",
                "stars": 4
              }
            ],
            "ranks": [
              [
                "M",
                11250
              ],
              [
                "L",
                30000
              ],
              [
                "K",
                50000
              ],
              [
                "J",
                65000
              ],
              [
                "I",
                90000
              ],
              [
                "H",
                115000
              ],
              [
                "G",
                145000
              ],
              [
                "F",
                169000
              ],
              [
                "E",
                225000
              ],
              [
                "D",
                250000
              ],
              [
                "C",
                300000
              ],
              [
                "B",
                320000
              ],
              [
                "A",
                364125
              ]
            ]
          },
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "pts"
            }
          ],
          "items": [
            {
              "name": "Rock Titan",
              "g": "Olympus",
              "pts": 5000
            },
            {
              "name": "Ice, Lava & Tornado Titans",
              "g": "Olympus",
              "pts": 10000
            },
            {
              "name": "Demon Tide",
              "g": "Twilight Town",
              "pts": 5000
            },
            {
              "name": "Angelic Amber",
              "g": "Toy Box",
              "pts": 5000
            },
            {
              "name": "King of Toys",
              "g": "Toy Box",
              "pts": 10000
            },
            {
              "name": "Chaos Carriage",
              "g": "Kingdom of Corona",
              "pts": 5000
            },
            {
              "name": "Grim Guardianess",
              "g": "Kingdom of Corona",
              "pts": 10000
            },
            {
              "name": "Lump of Horror",
              "g": "Monstropolis",
              "pts": 10000
            },
            {
              "name": "Marshmallow",
              "g": "Arendelle",
              "pts": 5000
            },
            {
              "name": "Sköll",
              "g": "Arendelle",
              "pts": 10000
            },
            {
              "name": "Lightning Angler",
              "g": "The Caribbean",
              "pts": 5000
            },
            {
              "name": "Davy Jones",
              "g": "The Caribbean",
              "pts": 10000
            },
            {
              "name": "Darkubes",
              "g": "San Fransokyo",
              "pts": 5000
            },
            {
              "name": "Dark Baymax",
              "g": "San Fransokyo",
              "pts": 10000
            },
            {
              "name": "Demon Tide",
              "g": "The Keyblade Graveyard",
              "pts": 10000
            },
            {
              "name": "Young Xehanort, Ansem & Xemnas",
              "g": "The Keyblade Graveyard",
              "pts": 10000
            },
            {
              "name": "Dark Inferno",
              "g": "The Keyblade Graveyard",
              "pts": 20000
            },
            {
              "name": "Armored Xehanort",
              "g": "Scala ad Caelum",
              "pts": 10000
            },
            {
              "name": "Master Xehanort",
              "g": "Scala ad Caelum",
              "pts": 10000
            },
            {
              "name": "Armored Xehanort",
              "g": "Re Mind",
              "pts": 10000
            },
            {
              "name": "Data Vanitas",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Dark Riku",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Xigbar",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Saïx",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Luxord",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Marluxia",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Larxene",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Terra-Xehanort",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Young Xehanort",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Ansem",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Xemnas",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Xion",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Data Master Xehanort",
              "g": "Limitcut Episode",
              "pts": 25000
            },
            {
              "name": "Yozora",
              "g": "Secret Episode",
              "pts": 30000
            }
          ]
        }
      ]
    },
    {
      "id": "gummi",
      "sections": [
        {
          "id": "gummibattles",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "area"
            },
            {
              "k": "score"
            },
            {
              "k": "blueprint"
            }
          ],
          "items": [
            {
              "name": "Countdown 1",
              "c": false
            },
            {
              "name": "Countdown 2",
              "c": false
            },
            {
              "name": "Countdown 3",
              "c": false
            },
            {
              "name": "Countdown 4",
              "c": false
            },
            {
              "name": "Countdown 5",
              "c": false
            },
            {
              "name": "Countdown 6",
              "c": false
            },
            {
              "name": "Countdown 7",
              "c": false
            },
            {
              "name": "Countdown 8",
              "c": false
            },
            {
              "name": "Countdown 9",
              "c": false
            },
            {
              "name": "Countdown 10",
              "c": false
            },
            {
              "name": "Countdown 11",
              "c": false
            },
            {
              "name": "Speed Skirmish 1",
              "c": false
            },
            {
              "name": "Speed Skirmish 2",
              "c": false
            },
            {
              "name": "Speed Skirmish 3",
              "c": false
            },
            {
              "name": "Speed Skirmish 4",
              "c": false
            },
            {
              "name": "Speed Skirmish 5",
              "c": false
            },
            {
              "name": "Speed Skirmish 6",
              "c": false
            },
            {
              "name": "Speed Skirmish 7",
              "c": false
            },
            {
              "name": "Speed Skirmish 8",
              "c": false
            },
            {
              "name": "Speed Skirmish 9",
              "c": false
            },
            {
              "name": "Speed Skirmish 10",
              "c": false
            },
            {
              "name": "Speed Skirmish 11",
              "c": false
            },
            {
              "name": "Clash with the Astrowarrior",
              "a": false
            },
            {
              "name": "Clash with the Flower Guardian",
              "a": false
            },
            {
              "name": "Clash with the Comet Crawlers",
              "c": false
            },
            {
              "name": "Clash with the Dreadshark",
              "a": false
            },
            {
              "name": "Clash with the Glacial Fortress"
            },
            {
              "name": "Clash with the Space Worm",
              "c": false,
              "a": false
            },
            {
              "name": "Clash with the Schwarzgeist",
              "a": false
            },
            {
              "name": "Clash with the Colossus Pyramid",
              "c": false,
              "a": false
            },
            {
              "name": "Clash with the Supreme Warrior",
              "c": false,
              "a": false
            },
            {
              "name": "Clash with the Scarlet Shark"
            },
            {
              "name": "Clash with the Omega Machina",
              "c": false
            }
          ],
          "checks": [
            {
              "k": "clear",
              "th": "th-gummibattles-clear"
            },
            {
              "k": "c",
              "th": "th-gummibattles-c",
              "sets": [
                "clear"
              ]
            },
            {
              "k": "a",
              "th": "th-gummibattles-a",
              "sets": [
                "c",
                "clear"
              ]
            }
          ]
        },
        {
          "id": "gummiblueprints",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "how"
            }
          ],
          "items": [
            {
              "name": "Highwind Lv.1"
            },
            {
              "name": "Highwind Lv.2"
            },
            {
              "name": "Highwind Lv.3"
            },
            {
              "name": "Highwind Lv.4"
            },
            {
              "name": "Highwind Peak"
            },
            {
              "name": "Invincible Lv.1"
            },
            {
              "name": "Invincible Lv.2"
            },
            {
              "name": "Invincible Lv.3"
            },
            {
              "name": "Invincible Lv.4"
            },
            {
              "name": "Invincible Peak"
            },
            {
              "name": "Falcon Lv.1"
            },
            {
              "name": "Falcon Lv.2"
            },
            {
              "name": "Falcon Lv.3"
            },
            {
              "name": "Falcon Lv.4"
            },
            {
              "name": "Falcon Peak"
            },
            {
              "name": "Red Nocturne"
            },
            {
              "name": "Hot Rod"
            },
            {
              "name": "Necho Cat"
            },
            {
              "name": "Ghostabocky"
            },
            {
              "name": "Kooma Panda"
            },
            {
              "name": "Plush Sora"
            },
            {
              "name": "Gigas"
            },
            {
              "name": "Schwarzgeist"
            },
            {
              "name": "Moogle"
            },
            {
              "name": "Bomb"
            },
            {
              "name": "Cactuar"
            },
            {
              "name": "Imp"
            },
            {
              "name": "Tonberry"
            },
            {
              "name": "Endymion"
            },
            {
              "name": "Ultros"
            },
            {
              "name": "Bismarck"
            },
            {
              "name": "Omega"
            },
            {
              "name": "Galleon"
            },
            {
              "name": "Submarine"
            },
            {
              "name": "Locomotive"
            },
            {
              "name": "Supercar"
            },
            {
              "name": "Sweet Wheels"
            },
            {
              "name": "Airship"
            },
            {
              "name": "Craft Airplane"
            },
            {
              "name": "Dino Soarer"
            },
            {
              "name": "Cardboard Warrior"
            },
            {
              "name": "Wubber Ducky"
            },
            {
              "name": "Rhino Beetle"
            },
            {
              "name": "Pavilion"
            },
            {
              "name": "Stationery Squadron"
            },
            {
              "name": "Home Sweet Home"
            },
            {
              "name": "Palanquin"
            },
            {
              "name": "Question Mark"
            },
            {
              "name": "Vega"
            },
            {
              "name": "Sirius"
            },
            {
              "name": "Shooting Star"
            },
            {
              "name": "Golden Highwind"
            }
          ]
        },
        {
          "id": "gummitreasures",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "area"
            },
            {
              "k": "how"
            }
          ],
          "items": [
            {
              "name": "Flat Helm/G"
            },
            {
              "name": "Mini-Helm/G"
            },
            {
              "name": "Darkness/G"
            },
            {
              "name": "Ghostabocky"
            },
            {
              "name": "Red Nocturne"
            },
            {
              "name": "Craft Airplane"
            },
            {
              "name": "Rhino Beetle"
            },
            {
              "name": "Plush Sora"
            },
            {
              "name": "Question Mark"
            },
            {
              "name": "Supercar"
            },
            {
              "name": "Solid Helm/G"
            },
            {
              "name": "Long Helm/G"
            },
            {
              "name": "Beetle Horn/G"
            },
            {
              "name": "Angel/G"
            },
            {
              "name": "Necho Cat"
            },
            {
              "name": "Kooma Panda"
            },
            {
              "name": "Hot Rod"
            },
            {
              "name": "Submarine"
            },
            {
              "name": "Locomotive"
            },
            {
              "name": "Wubber Ducky"
            },
            {
              "name": "Gigas"
            },
            {
              "name": "Schwarzgeist"
            },
            {
              "name": "Dino Soarer"
            },
            {
              "name": "Cardboard Warrior"
            },
            {
              "name": "Airship"
            },
            {
              "name": "Pavilion"
            },
            {
              "name": "Home Sweet Home"
            },
            {
              "name": "Galleon"
            },
            {
              "name": "Palanquin"
            },
            {
              "name": "Golden Highwind"
            },
            {
              "name": "Sphere Helm/G"
            },
            {
              "name": "Bridge/G"
            },
            {
              "name": "Big Bridge/G"
            },
            {
              "name": "Mast/G"
            },
            {
              "name": "Sweet Wheels"
            },
            {
              "name": "Stationery Squadron"
            }
          ]
        },
        {
          "id": "gummispheres",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "area"
            }
          ],
          "items": [
            {
              "name": "Treasure Sphere α",
              "area": "Starlight Way"
            },
            {
              "name": "Treasure Sphere β",
              "area": "Starlight Way"
            },
            {
              "name": "Treasure Sphere γ",
              "area": "Starlight Way"
            },
            {
              "name": "Treasure Sphere δ",
              "area": "Misty Stream"
            },
            {
              "name": "Treasure Sphere ε",
              "area": "Misty Stream"
            },
            {
              "name": "Treasure Sphere ζ",
              "area": "Misty Stream"
            },
            {
              "name": "Treasure Sphere η",
              "area": "The Eclipse"
            },
            {
              "name": "Treasure Sphere θ",
              "area": "The Eclipse"
            },
            {
              "name": "Treasure Sphere ι",
              "area": "The Eclipse"
            }
          ]
        },
        {
          "id": "gummifragments",
          "counter": true,
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "reward"
            }
          ],
          "items": [
            {
              "name": "Starlight Way",
              "max": 15,
              "reward": "Vega"
            },
            {
              "name": "Misty Stream",
              "max": 15,
              "reward": "Sirius"
            },
            {
              "name": "The Eclipse",
              "max": 15,
              "reward": "Shooting Star"
            }
          ]
        },
        {
          "id": "gummimissions",
          "cols": [
            {
              "k": "name",
              "name": true
            },
            {
              "k": "obj"
            },
            {
              "k": "reward"
            }
          ],
          "items": [
            {
              "name": "Blast Off"
            },
            {
              "name": "Traveler"
            },
            {
              "name": "Master Traveler"
            },
            {
              "name": "Ultimate Traveler"
            },
            {
              "name": "World Seeker"
            },
            {
              "name": "Master World Seeker"
            },
            {
              "name": "Ultimate World Seeker"
            },
            {
              "name": "Astrowarrior Slayer"
            },
            {
              "name": "Flower Guardian Slayer"
            },
            {
              "name": "Comet Crawler Slayer"
            },
            {
              "name": "Dreadshark Slayer"
            },
            {
              "name": "Glacial Fortress Slayer"
            },
            {
              "name": "Space Worm Slayer"
            },
            {
              "name": "Schwarzgeist Slayer"
            },
            {
              "name": "Colossus Pyramid Slayer"
            },
            {
              "name": "Supreme Warrior Slayer"
            },
            {
              "name": "Scarlet Shark Slayer"
            },
            {
              "name": "Omega Machina Slayer"
            },
            {
              "name": "Heartless Hunter"
            },
            {
              "name": "Heartless Harrier"
            },
            {
              "name": "Heartless Menacer"
            },
            {
              "name": "Heartless Obliterator"
            },
            {
              "name": "Special Weapon Dabbler"
            },
            {
              "name": "Special Weapon Collector"
            },
            {
              "name": "Special Weapon Hoarder"
            },
            {
              "name": "Special Weapon Scholar"
            },
            {
              "name": "Special Weapon Authority"
            },
            {
              "name": "Junior Treasure Hunter",
              "spheres": 1
            },
            {
              "name": "Authorized Treasure Hunter",
              "spheres": 3
            },
            {
              "name": "Chief Treasure Hunter",
              "spheres": 5
            },
            {
              "name": "Veteran Treasure Hunter",
              "spheres": 7
            },
            {
              "name": "Champion Treasure Hunter",
              "spheres": 9
            },
            {
              "name": "Pro Builder"
            },
            {
              "name": "Elite Builder"
            },
            {
              "name": "Master Builder"
            },
            {
              "name": "Cactuar Gazer"
            },
            {
              "name": "Bomb Gazer"
            },
            {
              "name": "Moogle Gazer"
            },
            {
              "name": "Endymion Gazer"
            },
            {
              "name": "Tonberry Gazer"
            },
            {
              "name": "Imp Gazer"
            },
            {
              "name": "Bismarck Gazer"
            },
            {
              "name": "Ultros Gazer"
            },
            {
              "name": "Omega Gazer"
            },
            {
              "name": "Gummi Ship Completionist"
            }
          ],
          "autoCount": {
            "from": "gummispheres",
            "key": "spheres"
          }
        }
      ]
    }
  ],
  "worldSummary": {
    "worlds": [
      "Olympus",
      "Twilight Town",
      "Toy Box",
      "Kingdom of Corona",
      "Monstropolis",
      "Arendelle",
      "The Caribbean",
      "San Fransokyo",
      "The Hundred Acre Wood",
      "The Keyblade Graveyard",
      "The Final World",
      "Scala ad Caelum"
    ],
    "sections": [
      "treasures",
      "lucky",
      "charfiles",
      {
        "id": "flan",
        "key": "world"
      },
      "battlegates"
    ],
    "story": true,
    "storyGives": {
      "Olympus": [
        {
          "sec": "trophies",
          "name": "A New Journey"
        },
        {
          "sec": "trophies",
          "name": "Clash of the Gods"
        }
      ],
      "Twilight Town": [
        {
          "sec": "trophies",
          "name": "A Wish at Twilight"
        }
      ],
      "Toy Box": [
        {
          "sec": "trophies",
          "name": "Inseparable Friends"
        }
      ],
      "Kingdom of Corona": [
        {
          "sec": "trophies",
          "name": "Happily Ever After"
        }
      ],
      "Monstropolis": [
        {
          "sec": "trophies",
          "name": "The Power of Laughter"
        }
      ],
      "Arendelle": [
        {
          "sec": "trophies",
          "name": "An Act of True Love"
        }
      ],
      "The Caribbean": [
        {
          "sec": "trophies",
          "name": "Way of the Pirate"
        }
      ],
      "San Fransokyo": [
        {
          "sec": "trophies",
          "name": "Making a Difference"
        }
      ],
      "The Hundred Acre Wood": [
        {
          "sec": "trophies",
          "name": "Home Again"
        }
      ],
      "The Keyblade Graveyard": [
        {
          "sec": "trophies",
          "name": "The Hearts Joined to His"
        },
        {
          "sec": "trophies",
          "name": "No Matter What"
        }
      ],
      "Scala ad Caelum": [
        {
          "sec": "trophies",
          "name": "The Battle to End All"
        },
        {
          "sec": "trophies",
          "name": "Another Chapter Closed"
        }
      ]
    }
  },
  "autoChecks": [
    {
      "from": "battlegates",
      "to": "reports",
      "map": {
        "Battlegate 1": "Secret Report 1",
        "Battlegate 2": "Secret Report 2",
        "Battlegate 3": "Secret Report 3",
        "Battlegate 4": "Secret Report 4",
        "Battlegate 5": "Secret Report 5",
        "Battlegate 6": "Secret Report 6",
        "Battlegate 7": "Secret Report 7",
        "Battlegate 8": "Secret Report 8",
        "Battlegate 9": "Secret Report 9",
        "Battlegate 10": "Secret Report 10",
        "Battlegate 11": "Secret Report 11",
        "Battlegate 12": "Secret Report 12",
        "Battlegate 13": "Secret Report 13"
      }
    },
    {
      "from": "flan",
      "to": "records",
      "map": {
        "Cherry": "Cherry Flan",
        "Strawberry": "Strawberry Flan",
        "Orange": "Orange Flan",
        "Banana": "Banana Flan",
        "Grape": "Grape Flan",
        "Watermelon": "Watermelon Flan",
        "Honeydew": "Honeydew Flan"
      }
    },
    {
      "from": "flan",
      "to": "adversaries",
      "map": {
        "Cherry": "Cherry Flan",
        "Strawberry": "Strawberry Flan",
        "Orange": "Orange Flan",
        "Banana": "Banana Flan",
        "Grape": "Grape Flan",
        "Watermelon": "Watermelon Flan",
        "Honeydew": "Honeydew Flan"
      }
    },
    {
      "from": "gummimissions",
      "to": "gummiblueprints",
      "map": {
        "Moogle Gazer": "Moogle",
        "Bomb Gazer": "Bomb",
        "Cactuar Gazer": "Cactuar",
        "Imp Gazer": "Imp",
        "Tonberry Gazer": "Tonberry",
        "Endymion Gazer": "Endymion",
        "Ultros Gazer": "Ultros",
        "Bismarck Gazer": "Bismarck",
        "Omega Gazer": "Omega",
        "Pro Builder": "Vega",
        "Elite Builder": "Sirius",
        "Master Builder": "Shooting Star"
      }
    },
    {
      "from": "gummitreasures",
      "to": "gummiblueprints",
      "map": {
        "Airship": "Airship",
        "Home Sweet Home": "Home Sweet Home",
        "Supercar": "Supercar",
        "Hot Rod": "Hot Rod",
        "Question Mark": "Question Mark",
        "Wubber Ducky": "Wubber Ducky",
        "Craft Airplane": "Craft Airplane",
        "Gigas": "Gigas",
        "Necho Cat": "Necho Cat",
        "Kooma Panda": "Kooma Panda",
        "Sweet Wheels": "Sweet Wheels",
        "Red Nocturne": "Red Nocturne",
        "Palanquin": "Palanquin",
        "Ghostabocky": "Ghostabocky",
        "Cardboard Warrior": "Cardboard Warrior",
        "Locomotive": "Locomotive",
        "Stationery Squadron": "Stationery Squadron",
        "Galleon": "Galleon",
        "Submarine": "Submarine",
        "Rhino Beetle": "Rhino Beetle",
        "Golden Highwind": "Golden Highwind",
        "Plush Sora": "Plush Sora",
        "Schwarzgeist": "Schwarzgeist",
        "Pavilion": "Pavilion",
        "Dino Soarer": "Dino Soarer"
      }
    },
    {
      "from": "gummibattles",
      "to": "oriplus",
      "map": {
        "Clash with the Omega Machina": "Omega Machina"
      }
    },
    {
      "from": "promerits",
      "to": "databattles",
      "map": {
        "Data Vanitas": "Data Vanitas",
        "Data Dark Riku": "Data Dark Riku",
        "Data Xigbar": "Data Xigbar",
        "Data Saïx": "Data Saïx",
        "Data Luxord": "Data Luxord",
        "Data Marluxia": "Data Marluxia",
        "Data Larxene": "Data Larxene",
        "Data Terra-Xehanort": "Data Terra-Xehanort",
        "Data Young Xehanort": "Data Young Xehanort",
        "Data Ansem": "Data Ansem",
        "Data Xemnas": "Data Xemnas",
        "Data Xion": "Data Xion",
        "Data Master Xehanort": "Data Master Xehanort",
        "Yozora": "Yozora"
      }
    },
    {
      "from": "databattles",
      "to": "charfiles",
      "map": {
        "Yozora": "Yozora"
      }
    },
    {
      "from": "gummibattles",
      "check": "a",
      "to": "gummiblueprints",
      "map": {
        "Countdown 1": "Ghostabocky",
        "Countdown 2": "Supercar",
        "Countdown 3": "Craft Airplane",
        "Countdown 4": "Plush Sora",
        "Countdown 5": "Wubber Ducky",
        "Countdown 6": "Dino Soarer",
        "Countdown 7": "Gigas",
        "Countdown 8": "Galleon",
        "Countdown 9": "Necho Cat",
        "Countdown 10": "Locomotive",
        "Countdown 11": "Stationery Squadron",
        "Speed Skirmish 1": "Rhino Beetle",
        "Speed Skirmish 2": "Red Nocturne",
        "Speed Skirmish 3": "Question Mark",
        "Speed Skirmish 4": "Kooma Panda",
        "Speed Skirmish 5": "Submarine",
        "Speed Skirmish 6": "Cardboard Warrior",
        "Speed Skirmish 7": "Home Sweet Home",
        "Speed Skirmish 8": "Hot Rod",
        "Speed Skirmish 9": "Pavilion",
        "Speed Skirmish 10": "Palanquin",
        "Speed Skirmish 11": "Sweet Wheels"
      }
    },
    {
      "from": "gummibattles",
      "check": "a",
      "to": "gummitreasures",
      "map": {
        "Countdown 1": "Ghostabocky",
        "Countdown 2": "Supercar",
        "Countdown 3": "Craft Airplane",
        "Countdown 4": "Plush Sora",
        "Countdown 5": "Wubber Ducky",
        "Countdown 6": "Dino Soarer",
        "Countdown 7": "Gigas",
        "Countdown 8": "Galleon",
        "Countdown 9": "Necho Cat",
        "Countdown 10": "Locomotive",
        "Countdown 11": "Stationery Squadron",
        "Speed Skirmish 1": "Rhino Beetle",
        "Speed Skirmish 2": "Red Nocturne",
        "Speed Skirmish 3": "Question Mark",
        "Speed Skirmish 4": "Kooma Panda",
        "Speed Skirmish 5": "Submarine",
        "Speed Skirmish 6": "Cardboard Warrior",
        "Speed Skirmish 7": "Home Sweet Home",
        "Speed Skirmish 8": "Hot Rod",
        "Speed Skirmish 9": "Pavilion",
        "Speed Skirmish 10": "Palanquin",
        "Speed Skirmish 11": "Sweet Wheels",
        "Clash with the Comet Crawlers": "Darkness/G",
        "Clash with the Glacial Fortress": "Angel/G",
        "Clash with the Omega Machina": "Big Bridge/G",
        "Clash with the Scarlet Shark": "Mast/G"
      }
    },
    {
      "from": "gummibattles",
      "check": "c",
      "to": "gummitreasures",
      "map": {
        "Clash with the Astrowarrior": "Mini-Helm/G",
        "Clash with the Flower Guardian": "Mini-Helm/G",
        "Clash with the Glacial Fortress": "Long Helm/G",
        "Clash with the Dreadshark": "Beetle Horn/G",
        "Clash with the Schwarzgeist": "Schwarzgeist",
        "Clash with the Scarlet Shark": "Bridge/G"
      }
    },
    {
      "from": "gummibattles",
      "to": "gummitreasures",
      "map": {
        "Clash with the Astrowarrior": "Flat Helm/G",
        "Clash with the Dreadshark": "Solid Helm/G",
        "Clash with the Space Worm": "Airship",
        "Clash with the Schwarzgeist": "Golden Highwind",
        "Clash with the Colossus Pyramid": "Sphere Helm/G"
      }
    },
    {
      "from": "gummibattles",
      "to": "gummiblueprints",
      "map": {
        "Clash with the Space Worm": "Airship",
        "Clash with the Schwarzgeist": "Golden Highwind"
      }
    },
    {
      "from": "gummibattles",
      "check": "c",
      "to": "gummiblueprints",
      "map": {
        "Clash with the Schwarzgeist": "Schwarzgeist"
      }
    },
    {
      "from": "gummibattles",
      "to": "gummimissions",
      "map": {
        "Clash with the Astrowarrior": "Astrowarrior Slayer",
        "Clash with the Flower Guardian": "Flower Guardian Slayer",
        "Clash with the Comet Crawlers": "Comet Crawler Slayer",
        "Clash with the Dreadshark": "Dreadshark Slayer",
        "Clash with the Glacial Fortress": "Glacial Fortress Slayer",
        "Clash with the Space Worm": "Space Worm Slayer",
        "Clash with the Schwarzgeist": "Schwarzgeist Slayer",
        "Clash with the Colossus Pyramid": "Colossus Pyramid Slayer",
        "Clash with the Supreme Warrior": "Supreme Warrior Slayer",
        "Clash with the Scarlet Shark": "Scarlet Shark Slayer",
        "Clash with the Omega Machina": "Omega Machina Slayer"
      }
    },
    {
      "from": "gummifragments",
      "to": "gummimissions",
      "map": {
        "Starlight Way": "Pro Builder",
        "Misty Stream": "Elite Builder",
        "The Eclipse": "Master Builder"
      }
    },
    {
      "from": "gummifragments",
      "to": "gummiblueprints",
      "map": {
        "Starlight Way": "Vega",
        "Misty Stream": "Sirius",
        "The Eclipse": "Shooting Star"
      }
    }
  ]
};

(window.KH_GAMES = window.KH_GAMES || {})[TRACKER_GAME.id] = TRACKER_GAME;
