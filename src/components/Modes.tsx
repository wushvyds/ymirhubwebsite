import { Fish, Music, Anchor, Swords, Play } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const RODS = [
  {
    icon: Fish,
    name: 'Normal',
    desc: 'For most rods. Casts, shakes and plays the reel bar for you.',
  },
  {
    icon: Music,
    name: 'Pinion\u2019s Aria',
    desc: 'Tracks the glowing bar and can catch the falling notes in the music minigame.',
  },
  {
    icon: Anchor,
    name: 'Halibut Harpoon',
    desc: 'Reads the reel by colour and catches the \u201c!\u201d marks. Lightly tested, so report any bugs.',
  },
  {
    icon: Swords,
    name: 'Blackfairy',
    desc: 'Reels and plays the sword minigame, pressing your chosen key at the middle hole.',
  },
];

const EXTRAS = [
  ['Custom rods', 'Teach a new rod by picking colours or using pictures.'],
  ['Session report', 'Catch rate, fish per hour, rarity charts, best catches and estimated C$.'],
  ['Fish tracker', 'Count up to 3 mutations, fish or both.'],
  ['Simulation', 'A live picture of the reel with your last catch and session value.'],
  ['Discord', 'Catch messages and stat graphs, plus remote control with a bot.'],
  ['Themes', 'Including Christmas and Snow, with animated scenery you can switch off.'],
];

export function Modes() {
  return (
    <section id="modes" className="relative py-24 border-t border-ink-700/60">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-center">
            Pick your rod
          </h2>
          <p className="mt-3 text-center text-slate-400 max-w-xl mx-auto">
            Choose the rod type that matches what you are holding. Dreambreaker,
            Requiem and Darkheart are also listed, but untested.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RODS.map((r) => (
            <Reveal key={r.name}>
              <div className="h-full rounded-2xl bg-ink-900 border border-ink-700/60 p-6">
                <r.icon className="w-6 h-6 text-accent-300" />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{r.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{r.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <dl className="mt-12 grid sm:grid-cols-2 gap-x-10">
            {EXTRAS.map(([name, desc]) => (
              <div key={name} className="border-t border-ink-700/60 py-4">
                <dt className="font-display font-semibold text-white">{name}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-400">{desc}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal>
          <div className="mt-10 flex items-start gap-4 rounded-2xl border border-accent-400/30 bg-accent-500/10 p-6">
            <Play className="w-6 h-6 shrink-0 text-accent-300" />
            <div>
              <h3 className="font-display text-lg font-bold text-white">Before you start</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                Put your rod in slot 1, run Roblox in fullscreen and press \ once
                to turn on UI navigation. Then press F8.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
