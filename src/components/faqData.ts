interface FaqItem {
  q: string;
  a: string[];
  paths?: string[];
  bullets?: string[];
  steps?: string[];
  stepsTitle?: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'How do I set up the Fisch macro?',
    a: ['Ymir comes with a built-in macro called Fisch Auto.'],
    stepsTitle: 'Before you press start',
    steps: [
      'Put your rod in slot 1.',
      'Run Roblox in fullscreen.',
      'Press \\ once in Roblox to turn on UI navigation (needed for Navigation shaking).',
      'Select Fisch Auto in Ymir and choose your rod type.',
      'Press F8 to start or stop. F6 pauses and resumes.',
    ],
  },
  {
    q: 'Which rods are supported?',
    a: [
      'Choose Normal for most rods. Pinion\u2019s Aria, Halibut Harpoon and Blackfairy have their own rod types.',
      'Dreambreaker, Requiem and Darkheart are marked Untested. Halibut Harpoon has only been lightly tested, so please report bugs in the Discord.',
      'For any other rod, make a custom rod. A Lullaby rod is coming soon. Lullaby is hell to grind through btw.',
    ],
    paths: ['Settings \u2192 Macros \u2192 Rod type'],
  },
  {
    q: 'My reel bar isn\u2019t being detected ',
    a: ['The reel region is found automatically. If that fails on your screen, set it yourself.'],
    paths: ['Settings \u2192 Macros \u2192 Reel region'],
    bullets: [
      'Press Auto detect, then start a reel within 20 seconds.',
      'Or press Select region and drag a box around the reel bar. Reset clears it.',
      'Check that Rod type matches the rod you are holding, and that Custom rods is Off for built-in rods.',
      'Blackfairy needs Pictures detection for its reel. I love Oppressor more than Black fairy btw.',
    ],
  },
  {
    q: 'How do I check what the macro sees?',
    a: [
      'Turn on Test overlay. Running the macro then only watches the reel and shows the overlay and simulation. Nothing is clicked or pressed.',
      'Turn Test overlay off again when you want to fish.',
    ],
    paths: ['Settings \u2192 Macros \u2192 Debug \u2192 Test overlay'],
  },
  {
    q: 'How do I add a custom rod?',
    a: ['You can teach Ymir a rod by picking colours from a screenshot, or by using pictures of the bar and fish.'],
    paths: ['Settings \u2192 Macros \u2192 Advanced settings \u2192 Custom rods \u2192 New rod'],
    stepsTitle: 'Using Pick colours',
    steps: [
      'Take a screenshot while reeling (Print Screen or Win+Shift+S).',
      'Paste it with Ctrl+V, or open the file.',
      'Click up to 4 colours on the bar.',
      'Click up to 2 colours on the fish marker.',
      'Press Test detection, name the rod and save it.',
    ],
    bullets: ['Set Custom rods back to Off when you use a built-in rod type.'],
  },
  {
    q: 'How does the Blackfairy sword minigame work?',
    a: ['With the Blackfairy rod type, Ymir presses your special move key when the sword reaches the middle hole. The key is F by default.'],
    bullets: [
      'Turn it on or off with Enable sword minigame.',
      'Change the key with Special move Keybind.',
    ],
  },
  {
    q: 'My fish aren\u2019t being shaken',
    a: ['Check that Shake mode is set to Navigation and that you pressed \\ once in Roblox. With Shake mode Off, you shake yourself. Also who in the big 2026 doesn\u2019t have a rod with 100 lure?'],
    bullets: ['You can change the time between presses with Shake every (ms) in Advanced settings.'],
  },
  {
    q: 'Where are my catches saved?',
    a: [
      'Every catch is saved with its details to fisch_catches.json. On Windows, Ymir reads the catch message and builds a session report from it. But normally it\u2019s in your inventory DUh.',
      'Reset clears the file, including relic counts.',
    ],
    paths: ['Documents/ymir/fisch/fisch_catches.json'],
  },
  {
    q: 'How do I get reports on Discord?',
    a: ['Use a webhook for messages and graphs, or a bot if you also want to control the macro from Discord.'],
    paths: ['Settings \u2192 Discord'],
    bullets: [
      'Turn on Stat graph, pick how often, and choose Clock or Interval.',
      'With a bot, you can set a separate Graph channel ID.',
      'The fish tracker counts up to 3 mutations, fish or both.',
      'Never share your webhook URL or bot token.',
    ],
  },
  {
    q: 'The macro is getting flagged as a virus',
    a: [
      'Antivirus programs often flag apps built from Python that read the screen and send keyboard and mouse input, so this may be a false positive.',
      'Only download Ymir from the official links on this site or the official GitHub releases.',
    ],
  },
  {
    q: 'Will I get banned for using it?',
    a: [
      'No. Fisch 100% allows macro. I hope they don\u2019t ban it NGL.',
      'Enjoy the Macro noobs.',
    ],
  },
];

export type { FaqItem };
