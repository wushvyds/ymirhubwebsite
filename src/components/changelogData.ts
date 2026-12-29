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
        title: 'Fisch mode',
        items: [
          'Blackfairy now plays its sword minigame, pressing F at the middle hole',
          'Added Special move Keybind for the sword minigame (F by default)',
          'Do music minigame is now on by default',
          'Test overlay (Debug section): watches the reel and shows the overlay and simulation without clicking',
          'The Overlay section is now called Debug',
          'The Overlay section is now called Debug',
          'Added the Halibut Harpoon rod type: reads the reel by colour and catches the "!" marks',
          'The Fisch settings are split into clearer sections and sit above Overlay',
          'New order in the Rod type list; Dreambreaker, Requiem and Darkheart are marked "Untested"',
          'Added Custom rods (Advanced settings): teach a rod by picking colours or using pictures',
        ],
      },
      {
        title: 'Custom Rods',
        items: [
          'Take a screenshot of your reel/bar in fisch',
          'Go to Advanced Settings in macro tab.',
          'Click Add rod',
          'Upload the screenshot',
          'Place markers for the bar and the fish in the screenshot',
          'Save the custom rod and give it a name.',
          'Turn off custom rod when using any of the in built rods',
        ],
      },
  {
    version: '2.2.4',
    groups: [
      {
        title: 'Fisch mode',
        items: [
          'Added the Blackfairy rod type, with further improvements',
          'Added a fish tracker for up to 3 mutations, fish or both',
          'Simulation settings moved just above Advanced settings',
          'Longer names now fit in the report\u2019s fish tracker',
        ],
      },
      {
        title: 'Discord',
        items: [
          '\u201cSend on a schedule\u201d is now \u201cStat graph\u201d; when off, no final graph is sent',
          '\u201cOn the clock\u201d is now a Clock or Interval choice',
        ],
      },
      {
        title: 'App',
        items: [
          'Dropdowns can be searched by typing, with autofill',
          'New section headers and improved visuals in Settings',
          '\u201cCustomize\u201d is now \u201cAdvanced settings\u201d in the Theme section',
          'Mini bar position moved under Compact mode',
        ],
      },
    ],
  },
  {
    version: '2.2.3',
    groups: [
      {
        title: 'Themes',
        items: ['New Christmas and Snow themes', 'Moving scenery, with an Animated theme switch'],
      },
      {
        title: 'Overlay',
        items: ['Redesigned Fisch overlay that follows your theme', 'Added the live reel Simulation'],
      },
      {
        title: 'Fisch mode',
        items: [
          'Estimated sell value (C$) in reports and Discord catch messages',
          'Level and levels gained in the report',
          'Latest catch on the compact stats bar',
          'Better Pinion\u2019s Aria tracking and note catching',
          'Better reel bar auto detect, fish name and level reading',
          'Fisch files moved to Documents/ymir/fisch',
        ],
      },
    ],
  },
  {
    version: '2.2.2',
    groups: [
      {
        title: 'Base macro',
        items: [
          'Added the Schedule block and improved the UI',
          'The UI now scales with your resolution',
          'Improved earlier blocks',
          'Fixed built-in configs, which can now be edited and saved as new ones',
        ],
      },
      {
        title: 'Fisch mode',
        items: [
          'Better graphs and rarity detection for webhooks',
          'Added reel bar auto detect',
          'Added the Pinion\u2019s Aria rod type, including its minigame',
          'Every catch is saved to fisch_catches.json',
          'The report shows \u201cMythical or better\u201d instead of total weight',
        ],
      },
      {
        title: 'Discord',
        items: ['Optional graph channel for bots', 'Option to send graphs on full hours'],
      },
    ],
  },
];
