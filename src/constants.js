const STORAGE_KEY = "ww-rando-hint-tracker";
const CHECKED_KEY = "ww-rando-hint-tracker-checked";
const SETTINGS_KEY = "ww-rando-hint-tracker-settings";
const PREFERENCES_FILE = "preferences.json";
const APP_VERSION = "1.1.0";

const DATA_FILES = {
  items: "data/item_names.txt",
  bosses: "data/bosses.txt",
  locations: "data/location_pool.txt"
};

const IMAGE_ROOTS = {
  items: "assets/images/items/",
  bosses: "assets/images/bosses/",
  misc: "assets/images/misc/"
};

const FALLBACK_SECTORS = [
  "Forsaken Fortress", "Star Island", "Northern Fairy Island", "Gale Isle", "Crescent Moon Island", "Seven Star Isles", "Overlook Island",
  "Four Eye Reef", "Mother & Child Isles", "Spectacle Island", "Windfall Island", "Pawprint Isle", "Dragon Roost Island", "Flight Control Platform",
  "Western Fairy Island", "Rock Spire Isle", "Tingle Island", "Northern Triangle Island", "Eastern Fairy Island", "Fire Mountain", "Star Belt Archipelago",
  "Three Eye Reef", "Greatfish Isle", "Cyclops Reef", "Six Eye Reef", "Tower of the Gods Sector", "Eastern Triangle Island", "Thorned Fairy Island",
  "Needle Rock Isle", "Islet of Steel", "Stone Watcher Island", "Southern Triangle Island", "Private Oasis", "Bomb Island", "Birds Peak Rock",
  "Diamond Steppe Island", "Five Eye Reef", "Shark Island", "Southern Fairy Island", "Ice Ring Isle", "Forest Haven", "Cliff Plateau Isles",
  "Horseshoe Island", "Outset Island", "Headstone Island", "Two Eye Reef", "Angular Isles", "Boating Course", "Five Star Isles"
];

const OLD_MAN_HO_HO_SECTORS = [
  "Forsaken Fortress",
  "Northern Fairy Island",
  "Crescent Moon Island",
  "Flight Control Platform",
  "Stone Watcher Island",
  "Private Oasis",
  "Bomb Island",
  "Horseshoe Island",
  "Outset Island",
  "Two Eye Reef"
];

const BLUE_CHU_JELLY_SECTORS = [
  "Star Island",
  "Northern Fairy Island",
  "Crescent Moon Island",
  "Crescent Moon Island",
  "Overlook Island",
  "Mother & Child Isles",
  "Spectacle Island",
  "Pawprint Isle",
  "Western Fairy Island",
  "Rock Spire Isle",
  "Tingle Island",
  "Eastern Fairy Island",
  "Needle Rock Isle",
  "Stone Watcher Island",
  "Birds Peak Rock",
  "Diamond Steppe Island",
  "Shark Island",
  "Southern Fairy Island",
  "Thorned Fairy Island",
  "Cliff Plateau Isles",
  "Horseshoe Island",
  "Angular Isles",
  "Boating Course"
];

const TRACKED_AREAS = [
  { name: "Dragon Roost Cavern", imageKind: "boss", imageName: "Gohma", matchNames: ["Dragon Roost Cavern"] },
  { name: "Forbidden Woods", imageKind: "boss", imageName: "Kalle Demos", matchNames: ["Forbidden Woods"] },
  { name: "Tower of the Gods", imageKind: "boss", imageName: "Gohdan", matchNames: ["Tower of the Gods"], excludedMapTargets: ["Tower of the Gods Sector"] },
  { name: "Forsaken Fortress", imageKind: "boss", imageName: "Helmaroc King", matchNames: ["Forsaken Fortress"], excludedMapTargets: ["Forsaken Fortress Sector"] },
  { name: "Earth Temple", imageKind: "boss", imageName: "Jalhalla", matchNames: ["Earth Temple"] },
  { name: "Wind Temple", imageKind: "boss", imageName: "Molgera", matchNames: ["Wind Temple"] },
  { name: "Mailbox", imageKind: "misc", imageName: "Mailbox", matchNames: ["Mailbox"] },
  { name: "The Great Sea", imageKind: "misc", imageName: "Great Sea", matchNames: ["Great Sea"] },
  { name: "Hyrule", imageKind: "misc", imageName: "Hyrule", matchNames: ["Hyrule", "Hyrule Castle"] },
  { name: "Ganon's Tower", imageKind: "boss", imageName: "Ganondorf", matchNames: ["Ganon's Tower"] }
];

const MANUAL_AREA_ABBREVIATIONS = {
  DRC: "Dragon Roost Cavern",
  DRI: "Dragon Roost Island",
  FW: "Forbidden Woods",
  FH: "Forest Haven",
  FF: "Forsaken Fortress",
  GT: "Ganon's Tower",
  NFI: "Northern Fairy Island",
  SFI: "Southern Fairy Island",
  WFI: "Western Fairy Island",
  EFI: "Eastern Fairy Island",
  TFI: "Thorned Fairy Island",
  NTI: "Northern Triangle Island",
  ETI: "Eastern Triangle Island",
  STI: "Southern Triangle Island",
  TOTG: "Tower of the Gods",
  WT: "Wind Temple",
  ET: "Earth Temple",
  "M&C": "Mother & Child Isles",
  FCP: "Flight Control Platform"
};

const ITEM_IMAGE_ALIASES = {};

const ITEM_NAME_ALIASES = {
  "Cmd": "Command Melody",
  "Cheese": "Triforce Shard",
  "Cheese 1": "Triforce Shard 1",
  "Cheese 2": "Triforce Shard 2",
  "Cheese 3": "Triforce Shard 3",
  "Cheese 4": "Triforce Shard 4",
  "Cheese 5": "Triforce Shard 5",
  "Cheese 6": "Triforce Shard 6",
  "Cheese 7": "Triforce Shard 7",
  "Cheese 8": "Triforce Shard 8",
  "Bombs": "Bomb"
};

const DISPLAY_ITEM_ALIASES = {
  "Triforce Shard": "Triforce of Courage"
};

const NUMBERED_ITEM_GROUPS = [
  { baseName: "Treasure Chart", count: 46, aliases: ["Treasure Map"] },
  { baseName: "Triforce Chart", count: 8, aliases: [] }
];

const REQUIREMENT_ALIASES = {
  r: { key: "required", label: "Required" },
  req: { key: "required", label: "Required" },
  required: { key: "required", label: "Required" },
  p: { key: "possibly-required", label: "Possibly required" },
  possible: { key: "possibly-required", label: "Possibly required" },
  possibly: { key: "possibly-required", label: "Possibly required" },
  "possibly required": { key: "possibly-required", label: "Possibly required" },
  "possibly-required": { key: "possibly-required", label: "Possibly required" },
  n: { key: "not-required", label: "Not required" },
  nr: { key: "not-required", label: "Not required" },
  not: { key: "not-required", label: "Not required" },
  "not required": { key: "not-required", label: "Not required" },
  "not-required": { key: "not-required", label: "Not required" }
};

export { STORAGE_KEY, CHECKED_KEY, SETTINGS_KEY, PREFERENCES_FILE, APP_VERSION, DATA_FILES, IMAGE_ROOTS, FALLBACK_SECTORS, OLD_MAN_HO_HO_SECTORS, BLUE_CHU_JELLY_SECTORS, TRACKED_AREAS, MANUAL_AREA_ABBREVIATIONS, ITEM_IMAGE_ALIASES, ITEM_NAME_ALIASES, DISPLAY_ITEM_ALIASES, NUMBERED_ITEM_GROUPS, REQUIREMENT_ALIASES };