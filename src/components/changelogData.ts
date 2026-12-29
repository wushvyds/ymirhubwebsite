export type Release = {
  version: string;
  groups: { title: string; items: string[] }[];
};

// Newest first. Add the next release at the top.
export const RELEASES: Release[] = [
  {
    version: '2.2.5',
    groups: [
      {
        title: "Fisch mode",
        items: [
          "Blackfairy now plays its extra sword minigame, pressing F at the middle hole",
          "Added Special move Keybind: choose which key the sword minigame presses (F by default)",
          "Do music minigame is now On by default",
          "Test overlay (Debug section): watches the reel and shows the overlay and simulation without clicking",
          "The Overlay section is now called Debug",
          "Added the Halibut Harpoon rod type: reads the reel by colour and catches the \"!\" marks 👀",
          "The Fisch settings are split into clearer sections and sit above Overlay",
          "New order in the Rod type list; Dreambreaker, Requiem and Darkheart are marked \"Untested\"",
          "Added Custom rods (Advanced settings): teach a rod by picking colours or using pictures",
        ],
      },
      {
        title: "Custom rods",
        items: [
          "Take a screenshot of your reel/bar in fisch",
          "Go to Advanced Settings in macro tab.",
          "Click Add rod",
          "Upload the screenshot",
          "Place markers for the bar and the fish in the screenshot",
          "Save the custom rod and give it a name.",
          "Turn off custom rod when using any of the in built rods",
          "@Members (halibut harpoon is lightly tested since i dont own it, please report bugs in ",
        ],
      },
    ],
  },
  {
    version: '2.2.4',
    groups: [
      {
        title: "Fisch mode",
        items: [
          "Added the Blackfairy rod type (minigame will be added soon)",
          "Lots of improvements to Blackfairy",
          "Added a fish tracker: count up to 3 mutations, fish or both (find in discord->stat-graphs)",
          "Simulation settings moved just above Advanced settings",
          "Longer names now fit in the report's fish tracker",
        ],
      },
      {
        title: "Discord",
        items: [
          "\"Send on a schedule\" is now \"Stat graph\"; when off, the final graph on stop is not sent either",
          "\"On the clock\" is now a Clock / Interval choice on the same line as \"Send every\"",
        ],
      },
      {
        title: "App",
        items: [
          "Dropdown search: type in the field itself, with autofill",
          "New section headers on all Settings tabs + Improved visuals",
          "\"Customize\" is now \"Advanced settings\" inside the Theme section",
          "\"Mini bar position\" moved under Compact mode and only shows while it is on",
        ],
      },
      {
        title: "Coming soon",
        items: [
          "Halibut Harpoon and Lullaby rod type macros",
        ],
      },
    ],
  },
  {
    version: '2.2.3',
    groups: [
      {
        title: "Themes",
        items: [
          "New themes: Christmas and Snow",
          "Added moving scenery to themes, with an \"Animated theme\" switch in Settings > UI",
        ],
      },
      {
        title: "Overlay",
        items: [
          "Redesigned the Fisch overlay to follow your theme, with status and reel labels",
          "Added Simulation: a live picture of the reel, with your last catch and the session value",
        ],
      },
      {
        title: "Fisch mode",
        items: [
          "Added estimated sell value (C$) to the report and Discord catch messages",
          "The report shows your level and levels gained",
          "The compact stats bar shows your latest catch",
          "Improved Pinion's Aria bar tracking and note catching",
          "Improved reel bar auto detect",
          "Improved fish name and level reading",
          "Fisch files now live in Documents/ymir/fisch (older files are moved there automatically)",
        ],
      },
    ],
  },
  {
    version: '2.2.2',
    groups: [
      {
        title: "Base Macro",
        items: [
          "Added Schedule block and Improved the UI",
          "The UI now scales with your resolution",
          "Improved previous blocks logic and UI",
          "Fixed built-in configs not working",
          "Built-in configs can now be edited (saved as a new config)",
        ],
      },
      {
        title: "Fisch mode",
        items: [
          "Improved the Graphs and rarity detection for webhooks",
          "Added auto detect for region/reel bar",
          "Added Pinion's Aria rod type : Even does the minigame",
          "Every catch is saved with its details to fisch_catches.json (Reset clears it, relic counts included)",
          "The report shows \"Mythical or better\" instead of total weight",
        ],
      },
      {
        title: "Discord",
        items: [
          "Optional graph channel for bots: stats graphs are posted only there",
          "New \"On the clock\" option: send stats graphs on full hours instead of counting from the start",
        ],
      },
    ],
  },
];
